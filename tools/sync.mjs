#!/usr/bin/env node
// Brings one canvas from Claude Design into this repository. One way only.
//   node tools/sync.mjs status app
//   node tools/sync.mjs plan   app <listing>
//   node tools/sync.mjs apply  app <listing> <folder with downloads>...
// <listing> is what the artifact tool list_files answered: its JSON as it is,
// or one line per file with the path and the sha256 (12 or more characters).
// It can also hold lines "asset <id> <sha256>" for uploaded pictures.
// AGENTS.md says how a Claude session collects both.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, build, listFiles, readConfig } from './build.mjs';
import { CompileError } from './lib/compile.mjs';

const PREFIX = 'project/';
const MANY = 10;
const TYPES = /\.(html|json|css|js|svg|png|jpe?g|webp|gif|woff2?|ttf)$/;
const EXTENSIONS = { svg: 'svg', png: 'png', jpeg: 'jpg', webp: 'webp', gif: 'gif' };

class SyncError extends Error {}
const sha = (data) => crypto.createHash('sha256').update(data).digest('hex');
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

function readListing(file) {
  const text = fs.readFileSync(file, 'utf8');
  const files = new Map();
  const assets = new Map();
  const add = (name, hash) => {
    if (!name.startsWith(PREFIX)) return;
    const short = name.slice(PREFIX.length);
    if (!/^[\w@.() -]+(\/[\w@.() -]+)*$/.test(short) || short.split('/').some((part) => /^\.+$/.test(part))) throw new SyncError(`Unsafe file name in the listing: ${name}`);
    if (!TYPES.test(short)) throw new SyncError(`${name} is a kind of file this repository doesn't take yet. Look at it, then add its type to TYPES in tools/sync.mjs.`);
    files.set(short, hash.toLowerCase());
  };
  const start = text.search(/[[{]/);
  let json = null;
  if (start >= 0) { try { json = JSON.parse(text.slice(start, Math.max(text.lastIndexOf('}'), text.lastIndexOf(']')) + 1)); } catch { /* lines, then */ } }
  if (json) {
    for (const item of Array.isArray(json) ? json : json.files || []) if (item.path && item.sha256) add(item.path, item.sha256);
  } else {
    for (const line of text.split('\n')) {
      const asset = /^asset\s+([0-9a-f]{32})\s+([0-9a-f]{12,64})\s*$/.exec(line);
      if (asset) { assets.set(asset[1], asset[2]); continue; }
      const item = /^(project\/.*?)\s+([0-9a-fA-F]{12,64})\s*$/.exec(line);
      if (item) add(item[1], item[2]);
      else if (line.trim() && !line.startsWith('#')) throw new SyncError(`Can't read this line of the listing: ${line.slice(0, 120)}`);
    }
  }
  if (!files.has('canvas.json')) throw new SyncError(`The listing has no ${PREFIX}canvas.json, so it isn't a whole canvas.`);
  return { files, assets };
}

// Sticky notes on the canvas are working notes, so only the layout comes here.
function publicLayout(data) {
  const { v, pages, boards, order } = JSON.parse(data);
  return `${JSON.stringify({ v, pages, boards, order }, null, 1)}\n`;
}

function open(id) {
  const canvas = readConfig().canvases.find((item) => item.id === id);
  if (!canvas) throw new SyncError(`design.config.json has no canvas "${id}".`);
  const home = path.join(ROOT, canvas.folder);
  const lockFile = path.join(home, 'canvas.lock.json');
  const lock = fs.existsSync(lockFile) ? JSON.parse(fs.readFileSync(lockFile, 'utf8')) : { files: {}, assets: {} };
  return { canvas, lock, lockFile, sources: path.join(home, 'canvas'), assetDir: path.join(home, 'assets') };
}

// Files somebody changed here by hand: the next sync would overwrite them.
function editedHere({ lock, sources }) {
  const here = new Set(listFiles(sources));
  const edited = Object.entries(lock.files).filter(([name, hash]) => {
    if (!here.has(name)) return true;
    return sha(fs.readFileSync(path.join(sources, name))) !== (name === 'canvas.json' ? lock.layout : hash);
  }).map(([name]) => name);
  return [...edited, ...[...here].filter((name) => !(name in lock.files))].sort();
}

function compare(space, listing) {
  const old = space.lock.files;
  const names = [...listing.files.keys()].sort();
  return {
    added: names.filter((name) => !(name in old)),
    changed: names.filter((name) => name in old && !old[name].startsWith(listing.files.get(name))),
    removed: Object.keys(old).filter((name) => !listing.files.has(name)).sort(),
  };
}

function show({ added, changed, removed }) {
  const total = added.length + changed.length + removed.length;
  if (!total) return console.log('Nothing changed on the canvas since the last sync.');
  for (const [mark, names] of [['+', added], ['~', changed], ['-', removed]]) for (const name of names) console.log(` ${mark} ${name}`);
  console.log(`${added.length} new, ${changed.length} changed, ${removed.length} removed.`);
}

function guard(space, diff, flags) {
  const edited = editedHere(space);
  if (edited.length && !flags.has('--overwrite')) {
    throw new SyncError(`Changed in this repository since the last sync, and a sync would overwrite it:\n${edited.map((n) => `   ${n}`).join('\n')}\nMove the change to the canvas first, or run again with --overwrite.`);
  }
  if (diff.removed.length > MANY && !flags.has('--many-removals')) {
    throw new SyncError(`${plural(diff.removed.length, 'file')} would be removed. Check that the listing is complete, then run again with --many-removals.`);
  }
}

function status(space) {
  const { lock } = space;
  console.log(`Artifact ${space.canvas.artifact}, synced at version ${lock.version || 'none'}: ${plural(Object.keys(lock.files).length, 'file')}.`);
  const edited = editedHere(space);
  if (edited.length) console.log(`Edited here by hand, a sync would overwrite:\n${edited.map((n) => `   ${n}`).join('\n')}`);
}

function plan(space, listing, flags) {
  const diff = compare(space, listing);
  show(diff);
  guard(space, diff, flags);
  const fetch = [...diff.added, ...diff.changed];
  if (fetch.length) console.log(`\nFetch with read_file:\n${JSON.stringify(fetch.map((name) => PREFIX + name))}`);
}

function apply(space, listing, folders, flags, version) {
  const diff = compare(space, listing);
  guard(space, diff, flags);
  const downloads = new Map();
  for (const folder of folders) for (const file of listFiles(folder)) {
    const data = fs.readFileSync(path.join(folder, file));
    downloads.set(sha(data), { data, file });
  }
  const find = (hash) => { for (const [full, item] of downloads) if (full.startsWith(hash)) return { full, ...item }; return null; };

  // Everything is checked in memory first, so a failed sync changes nothing.
  const incoming = new Map();
  const wanted = [...diff.added, ...diff.changed];
  const lost = wanted.filter((name) => { const item = find(listing.files.get(name)); if (item) incoming.set(name, item); return !item; });
  if (lost.length) throw new SyncError(`Not among the downloads:\n${JSON.stringify(lost.map((name) => PREFIX + name))}`);

  const files = { ...space.lock.files };
  for (const name of diff.removed) delete files[name];
  for (const [name, item] of incoming) files[name] = item.full;
  const next = (name) => (incoming.has(name) ? incoming.get(name).data : fs.readFileSync(path.join(space.sources, name)));
  const layout = publicLayout(next('canvas.json'));
  const homeless = Object.keys(JSON.parse(layout).boards).filter((name) => !(name in files));
  if (homeless.length) throw new SyncError(`On the canvas but not in the listing: ${homeless.join(', ')}. List the files again.`);

  const text = Object.keys(files).filter((name) => /\.(html|css|js|svg)$/.test(name)).map((name) => [name, next(name).toString('utf8')]);
  const secret = text.flatMap(([name, body]) => (body.match(/[\w.+-]+@[\w-]+(\.[a-z]{2,})+\b|https?:\/\/claude\.ai\/\S*/g) || []).map((hit) => `   ${name}: ${hit.slice(0, 60)}`));
  if (secret.length && !flags.has('--allow-private')) throw new SyncError(`Looks private, and this repository may be public:\n${secret.join('\n')}\nRemove it on the canvas, or run again with --allow-private if it is meant to be seen.`);

  // Some boards keep "/_blob/" and the ids apart, so any id in such a file counts.
  const ids = [...new Set(text.filter(([, body]) => body.includes('/_blob/')).flatMap(([, body]) => body.match(/\b[0-9a-f]{32}\b/g) || []))].sort();
  const have = new Map(listFiles(space.assetDir).map((file) => [file.split('.')[0], file]));
  const assets = {};
  const newAssets = new Map();
  const missing = [];
  for (const id of ids) {
    if (have.has(id)) { assets[id] = sha(fs.readFileSync(path.join(space.assetDir, have.get(id)))); continue; }
    const item = listing.assets.has(id) && find(listing.assets.get(id));
    if (!item) { missing.push(id); continue; }
    const extension = kind(item.data);
    if (!extension) throw new SyncError(`Picture ${id} is not an SVG, PNG, JPEG, WebP or GIF.`);
    newAssets.set(`${id}.${extension}`, item.data);
    assets[id] = item.full;
  }
  if (missing.length) throw new SyncError(`New pictures on the canvas. Take each sha256 from list_assets, add a line "asset <id> <sha256>" to the listing, fetch the picture with read_asset into one of the folders, and run again:\n${missing.map((id) => `   asset ${id}`).join('\n')}`);

  for (const name of diff.removed) fs.rmSync(path.join(space.sources, name), { force: true });
  for (const [name, item] of incoming) save(path.join(space.sources, name), name === 'canvas.json' ? layout : item.data);
  for (const [file, data] of newAssets) save(path.join(space.assetDir, file), data);
  for (const [id, file] of have) if (!(id in assets)) fs.rmSync(path.join(space.assetDir, file));
  const sorted = (map) => Object.fromEntries(Object.entries(map).sort(([a], [b]) => (a < b ? -1 : 1)));
  save(space.lockFile, `${JSON.stringify({ artifact: space.canvas.artifact, version: version || space.lock.version || null, layout: sha(layout), files: sorted(files), assets: sorted(assets) }, null, 1)}\n`);
  show(diff);
  build();
}

function kind(data) {
  const head = data.subarray(0, 400).toString('latin1');
  if (/<svg[\s>]/.test(head)) return EXTENSIONS.svg;
  if (head.startsWith('\x89PNG')) return EXTENSIONS.png;
  if (head.startsWith('\xff\xd8')) return EXTENSIONS.jpeg;
  if (head.startsWith('GIF8')) return EXTENSIONS.gif;
  if (head.startsWith('RIFF') && head.slice(8, 12) === 'WEBP') return EXTENSIONS.webp;
  return null;
}

function save(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
}

const args = process.argv.slice(2);
const flags = new Set(args.filter((arg) => arg.startsWith('--')));
const version = [...flags].find((flag) => flag.startsWith('--version='))?.slice('--version='.length);
const [command, id, listingFile, ...folders] = args.filter((arg) => !arg.startsWith('--'));
try {
  if (command === 'status' && id) status(open(id));
  else if (command === 'plan' && listingFile) plan(open(id), readListing(listingFile), flags);
  else if (command === 'apply' && listingFile) apply(open(id), readListing(listingFile), folders, flags, version);
  else throw new SyncError('Usage: node tools/sync.mjs status <canvas> | plan <canvas> <listing> | apply <canvas> <listing> <folder>... [--version=<artifact version>]');
} catch (error) {
  if (!(error instanceof SyncError || error instanceof CompileError)) throw error;
  console.error(`Stopped, nothing was synced. ${error.message}`);
  process.exit(1);
}
