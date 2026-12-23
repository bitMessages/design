#!/usr/bin/env node
// Builds preview/ from the canvases listed in design.config.json.
//   node tools/build.mjs
// Everything it writes uses relative addresses, so preview/ opens from a disk,
// from a local server and from a GitHub Pages sub-path alike.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { compileBoard, CompileError } from './lib/compile.mjs';
import { indexPage, prototypePage } from './lib/pages.mjs';

const TOOLS = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.dirname(TOOLS);
export const readConfig = () => JSON.parse(fs.readFileSync(path.join(ROOT, 'design.config.json'), 'utf8'));

const BLOB = /\/_blob\/([0-9a-f]{32})/g;
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const write = (file, text) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
};

export function listFiles(dir, base = dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .flatMap((e) => (e.isDirectory() ? listFiles(path.join(dir, e.name), base) : [path.relative(base, path.join(dir, e.name)).split(path.sep).join('/')]))
    .sort();
}

function boardScript(board) {
  const nodes = JSON.stringify(board.nodes);
  const logic = board.logic || 'class Component extends DCLogic {}';
  return `DC.board(${JSON.stringify(board.name)}, ${nodes}, function (DCLogic, React) {\n${logic}\nreturn Component;\n});\n`;
}

function boardPage(board, all, info, assets) {
  // The board itself first, then everything it imports, each once.
  const order = [board.name];
  for (let i = 0; i < order.length; i++) {
    for (const name of all.get(order[i]).imports) if (!order.includes(name)) order.push(name);
  }
  const used = order.map((name) => all.get(name));
  const fonts = [...new Set(used.flatMap((b) => b.fonts))];
  const styles = used.filter((b) => b.styles).map((b) => `<style data-board="${b.name}">\n${b.styles.replace(BLOB, (all_, id) => `assets/${assets[id]}`)}\n</style>`);
  const ids = [...new Set(used.flatMap((b) => [...(b.logic + JSON.stringify(b.nodes)).matchAll(/[0-9a-f]{32}/g)].map((m) => m[0])))]
    .filter((id) => assets[id]).sort();
  const script = (src) => `<script src="${src}"></script>`;
  return `<!doctype html>
<html lang="${board.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=${info.w}">
<title>${escape(info.title || board.title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${fonts.map((href) => `<link rel="stylesheet" href="${escape(href)}">`).join('\n')}
${board.css.map((href) => `<link rel="stylesheet" href="${href}">`).join('\n')}
<style>html,body,#board,#board>.dc-board{height:100%}</style>
${styles.join('\n')}
</head>
<body>
<div id="board"></div>
${script('../vendor/react.production.min.js')}
${script('../vendor/react-dom.production.min.js')}
${script('../vendor/runtime.js')}
${[...new Set(used.flatMap((b) => b.scripts))].map(script).join('\n')}
${ids.length ? `<script>DC.assets(${JSON.stringify(Object.fromEntries(ids.map((id) => [id, assets[id]])))});</script>\n` : ''}${order.map((name) => script(`boards/${name}.js`)).join('\n')}
<script>DC.mount(${JSON.stringify(board.name)});</script>
</body>
</html>
`;
}

function buildCanvas(canvas, out) {
  const from = path.join(ROOT, canvas.folder, 'canvas');
  const to = path.join(out, canvas.id);
  const files = listFiles(from);
  const layout = JSON.parse(fs.readFileSync(path.join(from, 'canvas.json'), 'utf8'));
  const assetDir = path.join(ROOT, canvas.folder, 'assets');
  const assets = Object.fromEntries(listFiles(assetDir).map((file) => [file.split('.')[0], file]));

  const boards = new Map();
  for (const file of files.filter((f) => f.endsWith('.dc.html'))) {
    const name = file.slice(0, -'.dc.html'.length);
    boards.set(name, compileBoard(fs.readFileSync(path.join(from, file), 'utf8'), name));
  }
  for (const board of boards.values()) {
    const lost = board.imports.filter((name) => !boards.has(name));
    if (lost.length) throw new CompileError(`${board.name}.dc.html imports missing boards: ${lost.join(', ')}`);
    const absent = [...board.css, ...board.scripts].filter((f) => !files.includes(f));
    if (absent.length) throw new CompileError(`${board.name}.dc.html loads missing files: ${absent.join(', ')}`);
  }

  const missing = new Set();
  for (const file of files.filter((f) => !f.endsWith('.dc.html') && f !== 'canvas.json')) {
    const target = path.join(to, file);
    if (file.endsWith('.css')) {
      const up = '../'.repeat(file.split('/').length - 1);
      write(target, fs.readFileSync(path.join(from, file), 'utf8').replace(BLOB, (all, id) => {
        if (!assets[id]) missing.add(id);
        return `${up}assets/${assets[id]}`;
      }));
    } else {
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.copyFileSync(path.join(from, file), target);
    }
  }
  if (missing.size) throw new CompileError(`${canvas.folder}/assets has no file for: ${[...missing].join(', ')}`);
  for (const file of Object.values(assets)) {
    fs.mkdirSync(path.join(to, 'assets'), { recursive: true });
    fs.copyFileSync(path.join(assetDir, file), path.join(to, 'assets', file));
  }
  for (const board of boards.values()) {
    const info = layout.boards[`${board.name}.dc.html`] || { w: 1280, h: 800, title: board.title };
    write(path.join(to, 'boards', `${board.name}.js`), boardScript(board));
    write(path.join(to, `${board.name}.html`), boardPage(board, boards, info, assets));
  }
  if (canvas.prototype) write(path.join(to, 'prototype.html'), prototypePage(canvas));
  return { ...canvas, layout };
}

export function build() {
  const config = readConfig();
  const out = path.join(ROOT, config.preview);
  fs.rmSync(out, { recursive: true, force: true });
  for (const item of config.shared || []) {
    fs.mkdirSync(path.dirname(path.join(ROOT, item.to)), { recursive: true });
    fs.copyFileSync(path.join(ROOT, item.from), path.join(ROOT, item.to));
  }
  const built = config.canvases.map((canvas) => buildCanvas(canvas, out));
  const vendor = path.join(out, 'vendor');
  fs.mkdirSync(vendor, { recursive: true });
  for (const file of listFiles(path.join(TOOLS, 'vendor'))) fs.copyFileSync(path.join(TOOLS, 'vendor', file), path.join(vendor, file));
  fs.copyFileSync(path.join(TOOLS, 'runtime', 'runtime.js'), path.join(vendor, 'runtime.js'));
  fs.copyFileSync(path.join(ROOT, config.shared[0].to), path.join(vendor, 'tokens.css'));
  write(path.join(out, 'index.html'), indexPage(config, built));
  write(path.join(out, '.nojekyll'), '');
  const count = built.reduce((sum, c) => sum + Object.keys(c.layout.boards).length, 0);
  console.log(`Built ${config.preview}/: ${count} boards. Open ${config.preview}/index.html`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { build(); } catch (error) {
    if (!(error instanceof CompileError)) throw error;
    console.error(`Build failed. ${error.message}`);
    process.exit(1);
  }
}
