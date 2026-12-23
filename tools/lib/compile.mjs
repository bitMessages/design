// Turns one Design Component board (*.dc.html) into data the small runtime in
// tools/runtime/runtime.js can draw. No dependencies.
//
// A board is an HTML page with three parts that matter:
//   <head> … </head>                       stylesheets and scripts of the page
//   <x-dc> … </x-dc>                       the template, with {{ holes }}
//   <script data-dc-script> … </script>    the logic: class Component extends DCLogic

const VOID = new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
const RAW = new Set(['script', 'style', 'textarea', 'title']);
const SPACE = /[\s]/;
const ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', middot: '·', hellip: '…', times: '×',
  ndash: '–', mdash: '—', rarr: '→', larr: '←', uarr: '↑', darr: '↓', copy: '©', reg: '®', deg: '°',
  bull: '•', laquo: '«', raquo: '»', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', minus: '−', plusmn: '±',
  thinsp: '\u2009', shy: '\u00ad', zwj: '\u200d', zwnj: '\u200c', le: '≤', ge: '≥', ne: '≠', check: '✓',
};

export class CompileError extends Error {}

function decode(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]*);/gi, (all, name) => {
    if (name[0] === '#') {
      const code = /^#x/i.test(name) ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      return String.fromCodePoint(code);
    }
    if (name in ENTITIES) return ENTITIES[name];
    throw new CompileError(`unknown entity ${all}: add it to ENTITIES in tools/lib/compile.mjs`);
  });
}

// ---- HTML to tree -----------------------------------------------------------
// Node: { tag, attrs: [[name, value | true]], children } or a string.
// Names keep their case, so onClick, viewBox and textScale survive as written.
export function parseHtml(html, where = 'template') {
  const root = { tag: '#root', attrs: [], children: [] };
  const stack = [root];
  const top = () => stack[stack.length - 1];
  const fail = (message, at) => {
    throw new CompileError(`${where}, line ${html.slice(0, at).split('\n').length}: ${message}`);
  };
  let i = 0;
  while (i < html.length) {
    if (html.startsWith('<!--', i)) {
      const end = html.indexOf('-->', i + 4);
      if (end < 0) fail('comment is never closed', i);
      i = end + 3;
      continue;
    }
    if (html.startsWith('</', i)) {
      const end = html.indexOf('>', i);
      const name = html.slice(i + 2, end).trim();
      if (stack.length === 1 || top().tag.toLowerCase() !== name.toLowerCase()) {
        fail(`</${name}> closes <${top().tag}>`, i);
      }
      stack.pop();
      i = end + 1;
      continue;
    }
    if (html[i] === '<' && /[a-z]/i.test(html[i + 1] || '')) {
      const start = i;
      i++;
      let tag = '';
      while (/[^\s/>]/.test(html[i])) tag += html[i++];
      const attrs = [];
      let selfClosed = false;
      for (;;) {
        while (SPACE.test(html[i])) i++;
        if (i >= html.length) fail(`<${tag}> is never closed`, start);
        if (html[i] === '>') { i++; break; }
        if (html[i] === '/') { selfClosed = html[i + 1] === '>'; i++; continue; }
        let name = '';
        while (/[^\s=/>]/.test(html[i])) name += html[i++];
        while (SPACE.test(html[i])) i++;
        if (html[i] !== '=') { attrs.push([name, true]); continue; }
        i++;
        while (SPACE.test(html[i])) i++;
        const quote = html[i];
        if (quote === '"' || quote === "'") {
          const end = html.indexOf(quote, i + 1);
          if (end < 0) fail(`${name}= is never closed`, i);
          attrs.push([name, decode(html.slice(i + 1, end))]);
          i = end + 1;
        } else {
          let value = '';
          while (/[^\s>]/.test(html[i])) value += html[i++];
          attrs.push([name, decode(value)]);
        }
      }
      const node = { tag, attrs, children: [] };
      top().children.push(node);
      const lower = tag.toLowerCase();
      if (RAW.has(lower)) {
        const end = html.toLowerCase().indexOf(`</${lower}`, i);
        if (end < 0) fail(`<${tag}> is never closed`, start);
        const text = html.slice(i, end);
        if (text) node.children.push(lower === 'textarea' || lower === 'title' ? decode(text) : text);
        i = html.indexOf('>', end) + 1;
      } else if (!VOID.has(lower) && !selfClosed) {
        stack.push(node);
      }
      continue;
    }
    let end = i;
    do { end = html.indexOf('<', end + 1); } while (end >= 0 && !/[a-z!/]/i.test(html[end + 1] || ''));
    if (end < 0) end = html.length;
    top().children.push(decode(html.slice(i, end)));
    i = end;
  }
  if (stack.length > 1) fail(`<${top().tag}> is never closed`, html.length);
  return root.children;
}

// ---- values with {{ holes }} --------------------------------------------------
// 'plain'                -> 'plain'
// '{{ a.b }}'            -> { p: ['a', 'b'] }         the raw value
// 'x {{ a }} y'          -> { s: ['x ', { p: ['a'] }, ' y'] }
// '{{ true }}', '{{ 3 }}', "{{ 'x' }}" -> { v: … }
function hole(source, where) {
  const text = source.trim();
  if (/^(true|false|null|undefined)$/.test(text)) {
    return { v: { true: true, false: false, null: null }[text] };
  }
  if (/^-?\d+(\.\d+)?$/.test(text)) return { v: Number(text) };
  const quoted = /^(['"])(.*)\1$/.exec(text);
  if (quoted) return { v: quoted[2] };
  if (!/^[\w$]+(\.[\w$]+)*$/.test(text)) throw new CompileError(`${where}: cannot read {{ ${text} }}`);
  return { p: text.split('.') };
}

export function parseValue(text, where) {
  if (text === true || !text.includes('{{')) return text;
  const whole = /^\s*\{\{([^{}]*)\}\}\s*$/.exec(text);
  return whole ? hole(whole[1], where) : { s: parseParts(text, where) };
}

// The same for text between tags, where spaces around a hole count.
function parseParts(text, where) {
  const parts = text.split(/\{\{([^{}]*)\}\}/g).map((part, i) => (i % 2 ? hole(part, where) : part));
  return parts.filter((part) => part !== '');
}

// ---- tree to instructions -------------------------------------------------------
const camel = (name) =>
  /^(data|aria)-/.test(name) ? name : name.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());

function compileNodes(nodes, where, imports) {
  const out = [];
  nodes.forEach((node) => {
    if (typeof node === 'string') {
      // Line breaks between tags are layout of the source, not text.
      if (!node.trim() && node.includes('\n')) return;
      if (!node.includes('{{')) { out.push(node); return; }
      out.push({ t: 'text', parts: parseParts(node, where) });
      return;
    }
    const attr = Object.fromEntries(node.attrs);
    const kids = () => compileNodes(node.children, where, imports);
    if (node.tag === 'helmet') return;
    if (node.tag === 'sc-if') {
      out.push({ t: 'if', value: parseValue(attr.value, where), kids: kids() });
    } else if (node.tag === 'sc-for') {
      out.push({ t: 'for', list: parseValue(attr.list, where), as: attr.as || 'item', kids: kids() });
    } else if (node.tag === 'dc-import' || node.tag === 'x-import') {
      const own = new Set(['name', 'component-from-global-scope', 'style', 'hint-size']);
      const props = node.attrs
        .filter(([name]) => !own.has(name))
        .map(([name, value]) => [camel(name), parseValue(value, where)]);
      const item = { t: node.tag === 'dc-import' ? 'board' : 'global', props, kids: kids() };
      item.name = attr.name || attr['component-from-global-scope'];
      if (!item.name) throw new CompileError(`${where}: <${node.tag}> has no component name`);
      if (attr.style) item.style = parseValue(attr.style, where);
      if (item.t === 'board') imports.add(item.name);
      out.push(item);
    } else {
      const props = node.attrs.map(([name, value]) => [name, parseValue(value, where)]);
      out.push({ t: 'el', tag: node.tag, props, kids: kids() });
    }
  });
  return out;
}

const between = (text, open, close) => {
  const start = open.exec(text);
  if (!start) return null;
  const from = start.index + start[0].length;
  const to = text.indexOf(close, from);
  return to < 0 ? null : text.slice(from, to);
};

export function compileBoard(source, name) {
  const where = `${name}.dc.html`;
  // Only the first template and the first script count: a board file can carry a
  // stale second copy behind them. Its stylesheets still load on the canvas, with
  // the board, and win over the rules of others, so they are kept.
  const template = between(source, /<x-dc(?:\s[^>]*)?>/, '</x-dc>');
  if (template === null) throw new CompileError(`${where}: no <x-dc> block`);
  const afterTemplate = source.slice(source.indexOf('</x-dc>'));
  const logic = between(afterTemplate, /<script\b[^>]*\bdata-dc-script\b(?:[^>"']|"[^"]*"|'[^']*')*>/, '</script>') || '';
  const head = between(source, /<head(?:\s[^>]*)?>/, '</head>') || '';

  const headNodes = parseHtml(head, where).filter((node) => typeof node !== 'string');
  const late = afterTemplate.match(/<link rel="stylesheet" href="(?!https:)[^"]+">/g) || [];
  const tree = parseHtml(template + late.join(''), where);
  const helmet = tree
    .filter((node) => node.tag === 'helmet')
    .flatMap((node) => node.children)
    .filter((node) => typeof node !== 'string');
  const pick = (nodes, tag, attr) =>
    nodes.filter((n) => n.tag === tag).map((n) => Object.fromEntries(n.attrs)[attr]).filter(Boolean);
  const isFont = (href) => href.startsWith('https://fonts.googleapis.com/');

  const imports = new Set();
  const nodes = compileNodes(tree, where, imports);
  const helmetLinks = pick(helmet, 'link', 'href');
  const board = {
    name,
    title: headNodes.find((n) => n.tag === 'title')?.children[0] || name,
    lang: /<html[^>]*\blang="([^"]+)"/.exec(source)?.[1] || 'en',
    css: pick(headNodes, 'link', 'href').filter((href) => !isFont(href)),
    scripts: pick(headNodes, 'script', 'src').filter((src) => src !== './support.js'),
    fonts: helmetLinks.filter(isFont),
    styles: helmet.filter((n) => n.tag === 'style').map((n) => n.children.join('')).join('\n').trim(),
    imports: [...imports],
    nodes,
    logic: logic.trim(),
  };
  const strange = helmetLinks.filter((href) => !isFont(href));
  if (strange.length) throw new CompileError(`${where}: unexpected link in <helmet>: ${strange}`);
  return board;
}
