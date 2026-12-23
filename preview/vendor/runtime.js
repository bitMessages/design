/* Draws compiled Design Component boards with React. Written for this repository:
   tools/lib/compile.mjs produces the data, this file renders it in the browser. */
(function () {
  'use strict';
  var React = window.React;
  var h = React.createElement;
  var boards = Object.create(null); // name -> { nodes, Logic }
  var assets = Object.create(null); // opaque id -> file name

  // ---- logic classes ------------------------------------------------------
  // Boards write `class Component extends DCLogic { state = {}; renderVals() {} }`.
  function DCLogic(props) {
    this.props = props || {};
    this.state = {};
  }
  DCLogic.prototype.setState = function (update, done) {
    var next = typeof update === 'function' ? update(this.state, this.props) : update;
    this.state = Object.assign({}, this.state, next);
    if (this.__host) this.__host.redraw(done);
  };
  DCLogic.prototype.forceUpdate = function (done) { if (this.__host) this.__host.redraw(done); };
  DCLogic.prototype.componentDidMount = function () {};
  DCLogic.prototype.componentDidUpdate = function () {};
  DCLogic.prototype.componentWillUnmount = function () {};
  DCLogic.prototype.renderVals = function () { return {}; };

  // ---- values -------------------------------------------------------------
  function read(value, scope) {
    if (value === null || typeof value !== 'object') return value;
    if ('v' in value) return value.v;
    if (value.p) {
      var at = scope;
      for (var i = 0; i < value.p.length && at != null; i++) at = at[value.p[i]];
      return at === null && i < value.p.length ? undefined : at;
    }
    if (value.s) return value.s.map(function (part) {
      var piece = read(part, scope);
      return piece == null || typeof piece === 'boolean' ? '' : String(piece);
    }).join('');
    return undefined; // { v: undefined } loses its key in JSON
  }

  // The canvas addresses pictures as /_blob/<id>; here they are files in assets/.
  function local(text) {
    return typeof text === 'string' && text.indexOf('/_blob/') >= 0
      ? text.replace(/\/_blob\/([0-9a-f]{32})/g, function (all, id) { return assets[id] ? 'assets/' + assets[id] : all; })
      : text;
  }

  var styleCache = new Map();
  function parseStyle(css) {
    if (css == null || css === '' || css === true) return undefined;
    if (typeof css === 'object') return css;
    if (styleCache.has(css)) return styleCache.get(css);
    var style = {}, depth = 0, quote = '', from = 0;
    for (var i = 0; i <= css.length; i++) {
      var c = css[i];
      if (quote) { if (c === '\\') i++; else if (c === quote) quote = ''; if (i < css.length) continue; }
      if (c === '"' || c === "'") { quote = c; continue; }
      if (c === '(') depth++;
      if (c === ')') depth--;
      if (i < css.length && (c !== ';' || depth > 0)) continue;
      var rule = css.slice(from, i), colon = rule.indexOf(':');
      from = i + 1;
      if (colon < 0) continue;
      var name = rule.slice(0, colon).trim(), value = local(rule.slice(colon + 1).trim());
      if (!name || !value) continue;
      if (name.slice(0, 2) !== '--') {
        name = name.toLowerCase().replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, function (all, l) { return l.toUpperCase(); });
      }
      style[name] = value;
    }
    if (styleCache.size > 4000) styleCache.clear();
    styleCache.set(css, style);
    return style;
  }

  // On an imported component the canvas honours only where it sits, so a colour
  // or an align-self written there has no effect. Same here, to match it.
  var PLACEMENT = ['position', 'left', 'right', 'top', 'bottom', 'inset', 'width', 'height', 'zIndex', 'transform'];
  function placement(style) {
    var kept = {}, any = false;
    PLACEMENT.forEach(function (name) { if (style && style[name] != null) { kept[name] = style[name]; any = true; } });
    return any ? kept : undefined;
  }

  var NAMES = {
    'class': 'className', 'for': 'htmlFor', tabindex: 'tabIndex', maxlength: 'maxLength', minlength: 'minLength',
    inputmode: 'inputMode', enterkeyhint: 'enterKeyHint', autocomplete: 'autoComplete', autocapitalize: 'autoCapitalize',
    autofocus: 'autoFocus', readonly: 'readOnly', colspan: 'colSpan', rowspan: 'rowSpan', srcset: 'srcSet',
    spellcheck: 'spellCheck', contenteditable: 'contentEditable', crossorigin: 'crossOrigin', playsinline: 'playsInline'
  };
  var BOOLEAN = { disabled: 1, checked: 1, readOnly: 1, autoFocus: 1, hidden: 1, multiple: 1, muted: 1, selected: 1, open: 1, required: 1, loop: 1, controls: 1 };

  function elementProps(pairs, scope, key) {
    var props = { key: key };
    pairs.forEach(function (pair) {
      var name = NAMES[pair[0]] || pair[0];
      if (/^on[a-z-]/.test(name)) name = name.replace(/-([a-z])/g, function (all, l) { return l.toUpperCase(); });
      var value = read(pair[1], scope);
      if (name === 'style') value = parseStyle(value);
      else if (BOOLEAN[name]) value = value === true || value === '' || (!!value && value !== 'false');
      else if (name === 'inert') value = value === false || value == null ? undefined : '';
      else if (value === true && pair[1] === true) value = '';
      else if (name === 'value') value = value == null ? '' : value;
      else value = local(value);
      props[name] = value;
    });
    return props;
  }

  // ---- drawing ------------------------------------------------------------
  function text(value, key, inSvg) {
    if (value == null || typeof value === 'boolean') return null;
    if (React.isValidElement(value) || Array.isArray(value)) return h(React.Fragment, { key: key }, value);
    return h(inSvg ? 'tspan' : 'span', { key: key, className: 'dc-text' }, String(value));
  }

  function draw(node, scope, key, inSvg) {
    if (typeof node === 'string') return node;
    switch (node.t) {
      case 'text':
        return h(React.Fragment, { key: key }, node.parts.map(function (part, i) {
          return typeof part === 'string' ? part : text(read(part, scope), i, inSvg);
        }));
      case 'if':
        return read(node.value, scope) ? h(React.Fragment, { key: key }, drawAll(node.kids, scope, inSvg)) : null;
      case 'for':
        var list = read(node.list, scope);
        if (!Array.isArray(list)) return null;
        return h(React.Fragment, { key: key }, list.map(function (item, index) {
          var inner = Object.assign({}, scope, { $index: index });
          inner[node.as] = item;
          return h(React.Fragment, { key: index }, drawAll(node.kids, inner, inSvg));
        }));
      case 'board':
      case 'global':
        var props = {};
        node.props.forEach(function (pair) { props[pair[0]] = read(pair[1], scope); });
        var kids = drawAll(node.kids, scope, inSvg);
        if (kids.length === 1 && kids[0] && kids[0].type === React.Fragment && node.t === 'global') {
          var flat = node.kids[0].t === 'text' ? node.kids[0].parts.map(function (part) { return read(part, scope); }) : null;
          if (flat && flat.every(function (part) { return typeof part === 'string' || typeof part === 'number'; })) kids = [flat.join('')];
        }
        if (kids.length) props.children = kids.length === 1 ? kids[0] : kids;
        var style = placement(parseStyle(read(node.style, scope)));
        if (node.t === 'board') return h(Board, { key: key, name: node.name, data: props, style: style });
        var Component = node.name.split('.').reduce(function (at, part) { return at && at[part]; }, window);
        if (!Component) return h('span', { key: key, className: 'dc-missing' }, node.name);
        // The canvas puts a box around it, which rules like `.row > *` can see.
        return h('div', { key: key, style: style || { display: 'contents' } }, h(Component, props));
      default:
        var tag = node.tag, svg = inSvg || tag === 'svg';
        if (tag === 'textarea' && node.kids.length) {
          var start = node.kids.map(function (kid) { return typeof kid === 'string' ? kid : read({ s: kid.parts }, scope); }).join('');
          return h(TextArea, { key: key, text: start, props: elementProps(node.props, scope) });
        }
        var children = drawAll(node.kids, scope, svg && tag !== 'foreignObject');
        return h.apply(null, [tag, elementProps(node.props, scope, key)].concat(children));
    }
  }
  function drawAll(nodes, scope, inSvg) {
    return nodes.map(function (node, i) { return draw(node, scope, i, inSvg); });
  }

  // A template writes a text field's first value between its tags. A later value
  // replaces it only while the visitor has not typed over it.
  class TextArea extends React.Component {
    constructor(props) { super(props); this.box = React.createRef(); }
    componentDidUpdate(before) {
      var box = this.box.current;
      if (before.text !== this.props.text && box && box.value === before.text) box.value = this.props.text;
    }
    render() { return h('textarea', Object.assign({ ref: this.box, defaultValue: this.props.text }, this.props.props)); }
  }

  // One board on screen: owns the logic instance and passes React's lifecycle on.
  class Board extends React.Component {
    constructor(props) {
      super(props);
      this.state = { tick: 0 };
      var board = boards[props.name];
      if (!board) return;
      this.logic = new board.Logic(props.data);
      this.logic.props = props.data;
      this.logic.__host = this;
    }
    redraw(done) { this.setState(function (s) { return { tick: s.tick + 1 }; }, done); }
    componentDidMount() { if (this.logic) this.logic.componentDidMount(); }
    componentDidUpdate(before) { if (this.logic) this.logic.componentDidUpdate(before.data); }
    componentWillUnmount() { if (this.logic) this.logic.componentWillUnmount(); }
    render() {
      var name = this.props.name, board = boards[name];
      if (!board) return h('div', { className: 'dc-missing' }, 'Board not found: ' + name);
      this.logic.props = this.props.data;
      var scope = Object.assign({}, this.props.data, this.logic.renderVals());
      return h('div', { className: 'dc-board', 'data-board': name, style: this.props.style }, drawAll(board.nodes, scope, false));
    }
  }

  window.DC = {
    Logic: DCLogic,
    assets: function (map) { Object.assign(assets, map); },
    board: function (name, nodes, makeLogic) {
      var Logic = makeLogic(DCLogic, React);
      boards[name] = { nodes: nodes, Logic: Logic || DCLogic };
    },
    mount: function (name) {
      window.ReactDOM.createRoot(document.getElementById('board')).render(h(Board, { name: name, data: {} }));
    }
  };
})();
