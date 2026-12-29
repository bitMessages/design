// The two pages that are not boards: the index and the phone-only prototype.
const escape = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wght@8..144,100..1000&amp;display=swap">';
const THEME = `<script>document.documentElement.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';</script>`;

export function prototypePage(canvas) {
  const p = canvas.prototype;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Prototype</title>
${THEME}
${FONTS}
<link rel="stylesheet" href="../vendor/tokens.css">
<style>
html,body{height:100%;margin:0}
body{display:flex;flex-direction:column;background:var(--surface-container);color:var(--on-surface);font:400 14px/20px "Roboto Flex",system-ui,sans-serif}
nav{display:flex;align-items:center;gap:4px;padding:4px 8px;flex:none}
nav a{display:inline-flex;align-items:center;min-height:44px;padding:0 12px;border-radius:22px;color:var(--primary);font-weight:500;text-decoration:none}
nav a:hover{background:var(--surface-container-high)}
nav a:focus-visible{outline:3px solid var(--primary)}
nav a:last-child{margin-left:auto}
#stage{flex:1;min-height:0;position:relative;overflow:hidden}
#phone{position:absolute;left:50%;top:0;width:${p.w}px;height:${p.h}px;overflow:hidden;transform-origin:0 0;border-radius:24px;background:var(--surface)}
iframe{position:absolute;left:${-p.x}px;top:${-p.y}px;width:${p.x + p.w}px;height:${p.y + p.h}px;border:0}
</style>
</head>
<body>
<nav><a href="../index.html">All screens</a><a href="${p.board}.html">With controls</a></nav>
<div id="stage"><div id="phone"><iframe src="${p.board}.html" title="Clickable prototype" scrolling="no"></iframe></div></div>
<script>
(function () {
  var stage = document.getElementById('stage'), phone = document.getElementById('phone');
  function fit() {
    var scale = Math.min(1.25, stage.clientWidth / ${p.w}, (stage.clientHeight - 8) / ${p.h});
    phone.style.transform = 'scale(' + scale + ') translateX(-50%)';
  }
  addEventListener('resize', fit);
  fit();
})();
</script>
</body>
</html>
`;
}

export function indexPage(config, canvases) {
  const first = canvases.find((canvas) => canvas.prototype);
  const groups = canvases.map((canvas) => ({ ...canvas, sections: canvas.layout.pages.map((page) => {
    const boards = Object.entries(canvas.layout.boards)
      .filter(([, board]) => board.page === page.id)
      .sort(([, a], [, b]) => a.y - b.y || a.x - b.x)
      .map(([file, board]) => ({ ...board, href: `${canvas.id}/${file.replace(/\.dc\.html$/, '')}.html` }));
    return { id: `${canvas.id}-${slug(page.id)}`, name: page.name, boards };
  }) }));
  const sections = groups.flatMap((group) => group.sections);
  // The part before the colon names a page in the bar, unless two pages share it.
  const short = (name) => name.replace(/:.*$/, '');
  const label = (name) => (sections.filter((s) => short(s.name) === short(name)).length > 1 ? name : short(name));
  const total = sections.reduce((sum, section) => sum + section.boards.length, 0);
  const heading = groups.length > 1 ? 'h3' : 'h2';
  const card = (board) => `<li class="card" data-find="${escape(board.title.toLowerCase())}">
<a href="${board.href}">
<span class="thumb" data-src="${board.href}" data-w="${board.w}" data-h="${board.h}"></span>
<span class="name">${escape(board.title)}</span>
<span class="meta">${board.w} × ${board.h}${board.is_interactive ? ' · clickable' : ''}</span>
</a></li>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(config.title)}</title>
${THEME}
${FONTS}
<link rel="stylesheet" href="vendor/tokens.css">
<style>
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:72px}
body{margin:0;background:var(--surface);color:var(--on-surface);font:400 16px/24px "Roboto Flex",system-ui,sans-serif}
a{color:inherit;text-decoration:none}
:focus-visible{outline:3px solid var(--primary);outline-offset:2px}
.wrap{max-width:1280px;margin:0 auto;padding:0 24px}
header .wrap{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:48px;align-items:center;padding-top:56px;padding-bottom:56px}
h1{margin:0 0 16px;font-size:clamp(36px,6vw,57px);line-height:1.1;font-weight:500;letter-spacing:-.01em;text-wrap:balance}
header p{margin:0 0 32px;max-width:52ch;color:var(--on-surface-variant);font-size:18px;line-height:28px}
.actions{display:flex;flex-wrap:wrap;gap:12px}
.btn{display:inline-flex;align-items:center;min-height:56px;padding:0 24px;border-radius:28px;font-weight:500;background:var(--secondary-container);color:var(--on-secondary-container)}
.btn.main{background:var(--primary);color:var(--on-primary)}
.device{position:relative;width:274px;height:592px;border-radius:32px;overflow:hidden;background:var(--surface-container);outline:8px solid var(--surface-container-highest)}
.device iframe{position:absolute;border:0;transform-origin:0 0;transform:scale(.7)}
.bar{position:sticky;top:0;z-index:2;background:var(--surface);border-bottom:1px solid var(--outline-variant)}
.bar .wrap{display:flex;align-items:center;gap:12px;padding-top:8px;padding-bottom:8px}
.bar nav{flex:1;min-width:0;display:flex;gap:4px;overflow-x:auto;scrollbar-width:none}
.bar nav a{flex:none;display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:20px;color:var(--on-surface-variant);font-size:14px;font-weight:500}
.bar nav a.first{color:var(--on-surface);font-weight:700}
.bar nav a.first:not(:first-child){margin-left:12px}
.bar nav a:hover{background:var(--surface-container-high)}
.bar input{flex:none;width:200px;height:40px;padding:0 16px;border:0;border-radius:20px;background:var(--surface-container-high);color:var(--on-surface);font:inherit;font-size:16px}
section{padding:40px 0 16px}
h2,h3{margin:0 0 4px;font-size:28px;line-height:36px;font-weight:500;text-wrap:balance}
.canvas+.canvas{margin-top:56px;border-top:1px solid var(--outline-variant)}
.canvas>h2{margin:0;padding-top:56px;font-size:45px;line-height:52px}
.canvas>h2+p{margin:8px 0 0;max-width:60ch;color:var(--on-surface-variant)}
.count{margin:0 0 20px;color:var(--on-surface-variant);font-size:14px;line-height:20px}
ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:24px 16px}
.card a{display:block;border-radius:16px}
.thumb{display:block;position:relative;aspect-ratio:4/3;border-radius:16px;overflow:hidden;background:var(--surface-container);margin-bottom:12px}
.thumb iframe{position:absolute;left:0;top:0;border:0;transform-origin:0 0;pointer-events:none}
.name{display:block;font-size:15px;line-height:20px;font-weight:500}
.meta{display:block;color:var(--on-surface-variant);font-size:13px;line-height:20px;font-variant-numeric:tabular-nums}
.card a:hover .name{color:var(--primary)}
[hidden]{display:none!important}
footer{padding:32px 0 56px;color:var(--on-surface-variant);font-size:14px}
@media (max-width:760px){
.wrap{padding:0 16px}
header .wrap{grid-template-columns:minmax(0,1fr);padding-top:40px;padding-bottom:32px}
.device{display:none}
.btn{flex:1 1 auto;justify-content:center}
.bar input{width:128px}
}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
</style>
</head>
<body>
<header><div class="wrap">
<div>
<h1>${escape(config.title)}</h1>
<p>Every screen, state and spec of the app, drawn live in the browser. Start with the prototype: it opens chats, joins the live area, changes settings and wipes the phone.</p>
<div class="actions">
${first ? `<a class="btn main" href="${first.id}/prototype.html">Open the prototype</a>\n<a class="btn" href="${first.id}/${first.prototype.board}.html">With controls</a>` : ''}
${groups.slice(1).map((g) => `<a class="btn" href="#${g.id}">${escape(g.title)}</a>`).join('\n')}
</div>
</div>
${first ? `<div class="device" id="device" data-src="${first.id}/${first.prototype.board}.html"></div>` : ''}
</div></header>
<div class="bar"><div class="wrap">
<nav aria-label="Pages">${groups.map((g) => (groups.length > 1 ? `<a class="first" href="#${g.id}">${escape(g.title)}</a>` : '') + g.sections.map((s) => `<a href="#${s.id}">${escape(label(s.name))}</a>`).join('')).join('')}</nav>
<input id="find" type="search" placeholder="Search" aria-label="Find a board">
</div></div>
<main class="wrap">
${groups.map((g) => `<div class="canvas" id="${g.id}">
${groups.length > 1 ? `<h2>${escape(g.title)}</h2>\n${g.note ? `<p>${escape(g.note)}</p>\n` : ''}` : ''}${g.sections.map((s) => `<section id="${s.id}">
<${heading}>${escape(s.name)}</${heading}>
<p class="count">${s.boards.length} ${s.boards.length === 1 ? 'board' : 'boards'}</p>
<ul>
${s.boards.map(card).join('\n')}
</ul>
</section>`).join('\n')}
</div>`).join('\n')}
<p id="none" hidden>No board has that in its title.</p>
</main>
<footer><div class="wrap">${total} boards on ${sections.length} pages.</div></footer>
<script>
(function () {
  // Thumbnails are the real boards in small frames, alive only near the screen.
  function load(box) {
    if (box.firstChild) return;
    var frame = document.createElement('iframe'), w = +box.dataset.w, scale = box.clientWidth / w;
    frame.src = box.dataset.src;
    frame.tabIndex = -1;
    frame.setAttribute('aria-hidden', 'true');
    frame.style.width = w + 'px';
    frame.style.height = Math.max(+box.dataset.h, box.clientHeight / scale) + 'px';
    frame.style.transform = 'scale(' + scale + ')';
    box.appendChild(frame);
  }
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) load(entry.target); else entry.target.textContent = '';
    });
  }, { rootMargin: '200px' });
  document.querySelectorAll('.thumb').forEach(function (box) { seen.observe(box); });
  addEventListener('resize', function () {
    document.querySelectorAll('.thumb iframe').forEach(function (frame) {
      var box = frame.parentNode;
      frame.style.transform = 'scale(' + box.clientWidth / box.dataset.w + ')';
    });
  });

  var device = document.getElementById('device');
  if (device && device.offsetParent) {
    var phone = document.createElement('iframe');
    phone.src = device.dataset.src;
    phone.title = 'Clickable prototype';
    phone.scrolling = 'no';
    phone.style.cssText = ${first ? JSON.stringify(`left:${-first.prototype.x * 0.7}px;top:${-first.prototype.y * 0.7}px;width:${first.prototype.x + first.prototype.w}px;height:${first.prototype.y + first.prototype.h}px`) : "''"};
    device.appendChild(phone);
  }

  document.getElementById('find').addEventListener('input', function () {
    var words = this.value.toLowerCase().trim().split(/\\s+/), any = false;
    document.querySelectorAll('main section').forEach(function (section) {
      var left = 0;
      section.querySelectorAll('.card').forEach(function (card) {
        card.hidden = !words.every(function (word) { return card.dataset.find.indexOf(word) >= 0; });
        if (!card.hidden) left++;
      });
      section.hidden = !left;
      any = any || left > 0;
    });
    document.querySelectorAll('.canvas').forEach(function (canvas) { canvas.hidden = !canvas.querySelector('section:not([hidden])'); });
    document.getElementById('none').hidden = any;
  });
})();
</script>
</body>
</html>
`;
}
