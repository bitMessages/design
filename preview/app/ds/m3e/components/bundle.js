/* @ds-bundle: {"format":4,"namespace":"M3E","components":[{"name":"Button"},{"name":"IconButton"},{"name":"ButtonGroup"},{"name":"SplitButton"},{"name":"FAB"},{"name":"FABMenu"},{"name":"Toolbar"},{"name":"NavigationBar"},{"name":"LoadingIndicator"},{"name":"ProgressIndicator"},{"name":"Slider"},{"name":"Switch"},{"name":"Card"},{"name":"Icon"}]} */
(function () {
  'use strict';
  var R = window.React;
  var h = R.createElement;
  var useState = R.useState, useEffect = R.useEffect, useRef = R.useRef, useCallback = R.useCallback;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(' ');
  }
  function omit(obj, keys) {
    var o = {};
    for (var k in obj) if (Object.prototype.hasOwnProperty.call(obj, k) && keys.indexOf(k) < 0) o[k] = obj[k];
    return o;
  }
  function reducedMotion() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }
  // Controlled-or-uncontrolled boolean/value state.
  function useControllable(value, defaultValue, onChange) {
    var s = useState(defaultValue);
    var isControlled = value !== undefined;
    var current = isControlled ? value : s[0];
    var set = useCallback(function (next) {
      if (!isControlled) s[1](next);
      if (onChange) onChange(next);
    }, [isControlled, onChange]);
    return [current, set];
  }
  // Damped spring integrator (mass 1). Returns position over time toward 1 from 0.
  function springStep(state, stiffness, damping, dt) {
    var c = 2 * damping * Math.sqrt(stiffness);
    var steps = Math.max(1, Math.ceil(dt / 0.004));
    var h1 = dt / steps;
    for (var i = 0; i < steps; i++) {
      var a = -stiffness * (state.x - 1) - c * state.v;
      state.v += a * h1;
      state.x += state.v * h1;
    }
    return state;
  }

  /* ---------------- Icon ---------------- */
  function Icon(props) {
    return h('span', {
      className: cx('m3e-icon', props.className),
      'data-fill': props.fill ? '' : undefined,
      style: props.size ? Object.assign({ '--_icon': props.size + 'px' }, props.style) : props.style,
      'aria-hidden': props['aria-label'] ? undefined : 'true',
      role: props['aria-label'] ? 'img' : undefined,
      'aria-label': props['aria-label']
    }, props.name);
  }

  var BTN_TYPE = { xs: 'label-large', s: 'label-large', m: 'title-medium', l: 'headline-small', xl: 'headline-large' };
  function typeClass(size, emphasized) {
    var t = BTN_TYPE[size] || 'label-large';
    return emphasized ? 'emphasized-' + t : t;
  }

  /* ---------------- Button ---------------- */
  function Button(props) {
    var variant = props.variant || 'filled';
    var size = props.size || 's';
    var shape = props.shape || 'round';
    var toggle = !!props.toggle && variant !== 'text';
    var st = useControllable(props.selected, !!props.defaultSelected, props.onSelectedChange);
    var rest = omit(props, ['variant', 'size', 'shape', 'toggle', 'selected', 'defaultSelected', 'onSelectedChange', 'icon', 'emphasized', 'className', 'children', 'onClick']);
    return h('button', Object.assign({ type: 'button' }, rest, {
      className: cx('m3e-btn', 'm3e-focus', props.className),
      'data-variant': variant, 'data-size': size, 'data-shape': shape,
      'data-toggle': toggle ? '' : undefined,
      'aria-pressed': toggle ? String(!!st[0]) : undefined,
      onClick: function (e) { if (toggle) st[1](!st[0]); if (props.onClick) props.onClick(e); }
    }),
      props.icon ? h(Icon, { name: props.icon, fill: toggle && st[0] }) : null,
      props.children != null ? h('span', { className: cx('m3e-btn-label', typeClass(size, props.emphasized)) }, props.children) : null);
  }

  /* ---------------- IconButton ---------------- */
  function IconButton(props) {
    var variant = props.variant || 'standard';
    var size = props.size || 's';
    var shape = props.shape || 'round';
    var width = props.width || 'default';
    var toggle = !!props.toggle;
    var st = useControllable(props.selected, !!props.defaultSelected, props.onSelectedChange);
    var rest = omit(props, ['variant', 'size', 'shape', 'width', 'toggle', 'selected', 'defaultSelected', 'onSelectedChange', 'icon', 'selectedIcon', 'className', 'onClick']);
    var on = toggle && st[0];
    return h('button', Object.assign({ type: 'button' }, rest, {
      className: cx('m3e-ibtn', 'm3e-focus', props.className),
      'data-variant': variant, 'data-size': size, 'data-shape': shape, 'data-width': width,
      'data-toggle': toggle ? '' : undefined,
      'aria-pressed': toggle ? String(!!st[0]) : undefined,
      onClick: function (e) { if (toggle) st[1](!st[0]); if (props.onClick) props.onClick(e); }
    }), h(Icon, { name: on && props.selectedIcon ? props.selectedIcon : props.icon, fill: on }));
  }

  /* ---------------- ButtonGroup ---------------- */
  function ButtonGroup(props) {
    var variant = props.variant || 'standard';
    var size = props.size || 's';
    var pressedState = useState(-1);
    var pressed = pressedState[0], setPressed = pressedState[1];
    var multiple = !!props.multiple;
    var sel = useControllable(props.value, props.defaultValue !== undefined ? props.defaultValue : (multiple ? [] : null), props.onChange);

    function release() { setPressed(-1); }
    function wrap(child, i) {
      return R.cloneElement(child, {
        key: child.key != null ? child.key : i,
        'data-pressed': pressed === i ? '' : undefined,
        onPointerDown: function (e) { setPressed(i); if (child.props.onPointerDown) child.props.onPointerDown(e); },
        onPointerUp: release, onPointerLeave: release, onPointerCancel: release
      });
    }
    var kids;
    if (props.options) {
      kids = props.options.map(function (o, i) {
        var isOn = multiple ? (sel[0] || []).indexOf(o.value) >= 0 : sel[0] === o.value;
        var common = {
          key: o.value, size: size, toggle: true, selected: isOn, disabled: o.disabled,
          variant: props.buttonVariant || 'tonal',
          onSelectedChange: function () {
            if (multiple) {
              var cur = (sel[0] || []).slice(); var at = cur.indexOf(o.value);
              if (at >= 0) cur.splice(at, 1); else cur.push(o.value);
              sel[1](cur);
            } else if (!isOn || !props.required) {
              sel[1](isOn && !props.required ? null : o.value);
            }
          }
        };
        if (o.label == null) return wrap(h(IconButton, Object.assign(common, { icon: o.icon, 'aria-label': o['aria-label'] || String(o.value), width: o.width || 'wide' })), i);
        return wrap(h(Button, Object.assign(common, { icon: o.icon, emphasized: isOn }), o.label), i);
      });
    } else {
      kids = R.Children.toArray(props.children).map(wrap);
    }
    return h('div', {
      className: cx('m3e-group', props.className), role: props.options ? 'group' : props.role,
      'aria-label': props['aria-label'], 'data-variant': variant, 'data-size': size, style: props.style
    }, kids);
  }

  /* ---------------- SplitButton ---------------- */
  function SplitButton(props) {
    var variant = props.variant || 'filled';
    var size = props.size || 's';
    var o = useControllable(props.open, !!props.defaultOpen, props.onOpenChange);
    var root = useRef(null);
    useEffect(function () {
      if (!o[0]) return;
      function onDoc(e) { if (root.current && !root.current.contains(e.target)) o[1](false); }
      function onKey(e) { if (e.key === 'Escape') o[1](false); }
      document.addEventListener('pointerdown', onDoc); document.addEventListener('keydown', onKey);
      return function () { document.removeEventListener('pointerdown', onDoc); document.removeEventListener('keydown', onKey); };
    }, [o[0]]);
    var items = props.items || [];
    return h('div', { ref: root, className: cx('m3e-split', props.className), 'data-variant': variant, 'data-size': size, 'data-open': o[0] ? '' : undefined },
      h('button', { type: 'button', className: 'm3e-split-lead m3e-focus', onClick: props.onClick, disabled: props.disabled },
        props.icon ? h(Icon, { name: props.icon }) : null,
        h('span', { className: typeClass(size, props.emphasized) }, props.label)),
      h('button', {
        type: 'button', className: 'm3e-split-trail m3e-focus', disabled: props.disabled,
        'aria-haspopup': 'menu', 'aria-expanded': String(!!o[0]), 'aria-label': props.menuLabel || 'More options',
        onClick: function () { o[1](!o[0]); }
      }, h(Icon, { name: 'keyboard_arrow_down', className: 'm3e-split-caret' })),
      o[0] && items.length ? h('div', { className: 'm3e-menu', role: 'menu' }, items.map(function (it, i) {
        return h('button', {
          key: i, type: 'button', role: 'menuitem', className: 'm3e-menu-item m3e-focus',
          onClick: function () { o[1](false); if (it.onSelect) it.onSelect(); }
        }, it.icon ? h(Icon, { name: it.icon }) : null, h('span', { className: 'label-large' }, it.label));
      })) : null);
  }

  /* ---------------- FAB / Extended FAB ---------------- */
  function FAB(props) {
    var size = props.size || 'fab';
    var color = props.color || 'primary-container';
    var extended = props.label != null && props.expanded !== false;
    var rest = omit(props, ['size', 'color', 'icon', 'label', 'expanded', 'lowered', 'className']);
    var labelType = size === 'large' ? 'headline-small' : size === 'medium' ? 'title-large' : 'title-medium';
    return h('button', Object.assign({ type: 'button' }, rest, {
      className: cx('m3e-fab', 'm3e-focus', props.className),
      'data-size': size, 'data-color': color, 'data-extended': extended ? '' : undefined, 'data-lowered': props.lowered ? '' : undefined,
      'aria-label': props['aria-label'] || (extended ? undefined : props.label)
    }), h(Icon, { name: props.icon || 'add' }),
      props.label != null ? h('span', { className: cx('m3e-fab-label', labelType), 'aria-hidden': extended ? undefined : 'true' }, props.label) : null);
  }

  /* ---------------- FAB menu ---------------- */
  var FABMENU_SET = { 'primary-container': 'primary', primary: 'primary', 'secondary-container': 'secondary', secondary: 'secondary', 'tertiary-container': 'tertiary', tertiary: 'tertiary' };
  function FABMenu(props) {
    var color = props.color || 'primary-container';
    var o = useControllable(props.open, !!props.defaultOpen, props.onOpenChange);
    var items = props.items || [];
    var open = !!o[0];
    useEffect(function () {
      if (!open) return;
      function onKey(e) { if (e.key === 'Escape') o[1](false); }
      document.addEventListener('keydown', onKey);
      return function () { document.removeEventListener('keydown', onKey); };
    }, [open]);
    return h('div', { className: cx('m3e-fabmenu', props.className), 'data-set': FABMENU_SET[color] || 'primary', 'data-open': open ? '' : undefined, style: props.style },
      h('div', { className: 'm3e-fabmenu-list', role: 'menu', 'aria-hidden': open ? undefined : 'true' }, items.map(function (it, i) {
        return h('button', {
          key: i, type: 'button', role: 'menuitem', tabIndex: open ? 0 : -1, className: 'm3e-fabmenu-item m3e-focus',
          style: { '--_i': items.length - 1 - i },
          onClick: function () { o[1](false); if (it.onSelect) it.onSelect(); }
        }, h(Icon, { name: it.icon }), h('span', { className: 'title-medium' }, it.label));
      })),
      h('button', {
        type: 'button', className: 'm3e-fabmenu-fab m3e-focus', 'data-color': color,
        'aria-expanded': String(open), 'aria-haspopup': 'menu', 'aria-label': open ? 'Close menu' : (props['aria-label'] || 'Open menu'),
        onClick: function () { o[1](!open); }
      }, h(Icon, { name: open ? 'close' : (props.icon || 'add') })));
  }

  /* ---------------- Toolbar ---------------- */
  function Toolbar(props) {
    var type = props.type || 'floating';
    return h('div', {
      role: 'toolbar', 'aria-label': props['aria-label'], 'aria-orientation': props.vertical ? 'vertical' : undefined,
      className: cx('m3e-toolbar', props.className), 'data-type': type, 'data-color': props.color || 'standard',
      'data-vertical': props.vertical ? '' : undefined, 'data-flat': props.elevated === false ? '' : undefined, style: props.style
    }, props.children);
  }

  /* ---------------- Navigation bar ---------------- */
  function NavigationBar(props) {
    var items = props.items || [];
    var v = useControllable(props.value, props.defaultValue !== undefined ? props.defaultValue : (items[0] && items[0].value), props.onChange);
    return h('nav', { className: cx('m3e-navbar', props.className), 'aria-label': props['aria-label'] || 'Main', style: props.style },
      items.map(function (it) {
        var active = it.value === v[0];
        var badge = it.badge;
        return h('button', {
          key: it.value, type: 'button', className: 'm3e-nav-item m3e-focus', 'aria-current': active ? 'page' : undefined,
          'data-active': active ? '' : undefined, onClick: function () { v[1](it.value); }
        },
          h('span', { className: 'm3e-nav-ind' },
            h(Icon, { name: it.icon, fill: active }),
            badge === true ? h('span', { className: 'm3e-badge', 'data-small': '' }) :
              badge != null ? h('span', { className: 'm3e-badge label-small', 'aria-label': badge + ' new' }, badge > 999 ? '999+' : String(badge)) : null),
          h('span', { className: cx('m3e-nav-label', active ? 'emphasized-label-medium' : 'label-medium') }, it.label));
      }));
  }

  /* ---------------- Loading indicator ---------------- */
  // Seven polar shapes approximating the M3 morph sequence (web has no MaterialShapes API).
  var N = 144;
  function polar(fn) {
    var pts = [], max = 0;
    for (var i = 0; i < N; i++) { var t = (i / N) * Math.PI * 2; var r = fn(t); pts.push(r); if (r > max) max = r; }
    return pts.map(function (r) { return r / max; });
  }
  function smooth(arr, k) {
    var out = [];
    for (var i = 0; i < arr.length; i++) { var s = 0; for (var j = -k; j <= k; j++) s += arr[(i + j + arr.length) % arr.length]; out.push(s / (2 * k + 1)); }
    return out;
  }
  function wavy(n, a) { return function (t) { return 1 + a * Math.cos(n * t); }; }
  function polygon(n, rot) {
    return function (t) { var seg = 2 * Math.PI / n; var x = ((t + rot) % seg + seg) % seg - seg / 2; return Math.cos(Math.PI / n) / Math.cos(x); };
  }
  function stadium(len, wid) {
    return function (t) {
      var dx = Math.cos(t), dy = Math.sin(t), lo = 0, hi = 2, d = len - wid;
      for (var i = 0; i < 24; i++) {
        var m = (lo + hi) / 2, px = dx * m, py = dy * m;
        var cxp = Math.max(-d, Math.min(d, px));
        if (Math.hypot(px - cxp, py) <= wid) lo = m; else hi = m;
      }
      return lo;
    };
  }
  function ellipse(a, b) { return function (t) { return 1 / Math.sqrt(Math.pow(Math.cos(t) / a, 2) + Math.pow(Math.sin(t) / b, 2)); }; }
  var SHAPES = null;
  function shapes() {
    if (SHAPES) return SHAPES;
    SHAPES = [
      polar(wavy(10, 0.11)),                                   // soft burst
      polar(wavy(9, 0.075)),                                   // 9-sided cookie
      smooth(polar(polygon(5, Math.PI / 2)), 6),              // rounded pentagon
      polar(stadium(1, 0.62)),                                 // pill
      polar(wavy(8, 0.06)),                                    // sunny
      polar(wavy(4, 0.11)),                                    // 4-sided cookie
      polar(ellipse(1, 0.8))                                   // oval
    ];
    return SHAPES;
  }
  function pathFor(rs, cxp, cyp, radius, rot) {
    var d = '';
    for (var i = 0; i < N; i++) {
      var t = (i / N) * Math.PI * 2 + rot;
      var x = cxp + Math.cos(t) * rs[i] * radius, y = cyp + Math.sin(t) * rs[i] * radius;
      d += (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2);
    }
    return d + 'Z';
  }
  function LoadingIndicator(props) {
    var pathRef = useRef(null);
    var size = props.size || 48;
    useEffect(function () {
      var S = shapes(), raf, last = performance.now(), idx = 0, hold = 0, spring = { x: 0, v: 0 }, rot = 0, rm = reducedMotion();
      var ACTIVE = 38 / 48 * size / 2;
      function frame(now) {
        var dt = Math.min(0.05, (now - last) / 1000); last = now;
        if (!rm) {
          // My design decision: morph every 650ms on the expressive fast-spatial spring (0.6 / 800).
          springStep(spring, 800, 0.6, dt);
          hold += dt;
          if (hold > 0.65) { hold = 0; idx = (idx + 1) % S.length; spring = { x: 0, v: 0 }; }
          rot += dt * Math.PI * 0.9;
        } else { rot += dt * Math.PI * 0.3; }
        var a = S[idx], b = S[(idx + 1) % S.length], p = rm ? 0 : spring.x;
        var rs = new Array(N);
        for (var i = 0; i < N; i++) rs[i] = a[i] + (b[i] - a[i]) * p;
        if (pathRef.current) pathRef.current.setAttribute('d', pathFor(rs, size / 2, size / 2, ACTIVE, rot + p * Math.PI / 2 + idx * Math.PI / 2));
        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
      return function () { cancelAnimationFrame(raf); };
    }, [size]);
    return h('span', {
      className: cx('m3e-loading', props.className), role: 'progressbar', 'aria-label': props['aria-label'] || 'Loading',
      'data-contained': props.contained ? '' : undefined, style: { width: size, height: size }
    }, h('svg', { width: size, height: size, viewBox: '0 0 ' + size + ' ' + size, 'aria-hidden': 'true' },
      h('path', { ref: pathRef, className: 'm3e-loading-shape' })));
  }

  /* ---------------- Progress indicators ---------------- */
  function useClock(active) {
    var s = useState(0);
    useEffect(function () {
      if (!active) return;
      var raf, t0 = performance.now();
      function f(now) { s[1]((now - t0) / 1000); raf = requestAnimationFrame(f); }
      raf = requestAnimationFrame(f);
      return function () { cancelAnimationFrame(raf); };
    }, [active]);
    return s[0];
  }
  function wavePath(x0, x1, cy, amp, wl, phase) {
    if (x1 <= x0) return '';
    var d = 'M' + x0.toFixed(2) + ' ' + (cy + amp * Math.sin((x0 / wl) * 2 * Math.PI + phase)).toFixed(2);
    for (var x = x0 + 1; x <= x1; x += 1) d += 'L' + x.toFixed(2) + ' ' + (cy + amp * Math.sin((x / wl) * 2 * Math.PI + phase)).toFixed(2);
    return d;
  }
  function LinearProgress(props) {
    var w = props.width || 240, wavy = !!props.wavy, ind = props.value == null;
    var rm = reducedMotion();
    var t = useClock((ind || wavy) && !rm);
    var H = wavy ? 10 : 4, cy = H / 2, sw = 4, cap = sw / 2, gap = 4;
    var a0, a1;
    if (ind) { var cyc = (t % 1.8) / 1.8; var L = w * 0.42; a0 = -L + (w + L) * cyc; a1 = a0 + L; }
    else { a0 = 0; a1 = Math.max(0, Math.min(1, props.value)) * w; }
    var s0 = Math.max(cap, a0 + cap), s1 = Math.min(w - cap, a1 - cap);
    var wl = ind ? 20 : 40, amp = wavy ? 3 : 0, phase = -t * 2 * Math.PI * 0.8;
    var active = s1 > s0 ? (amp ? wavePath(s0, s1, cy, amp, wl, phase) : 'M' + s0 + ' ' + cy + 'L' + s1 + ' ' + cy) : '';
    var tracks = [];
    var tStart = a1 + gap + cap, tEnd = w - cap;
    if (!ind) { if (tEnd > tStart) tracks.push([tStart, tEnd]); }
    else {
      if (a0 - gap - cap > cap) tracks.push([cap, a0 - gap - cap]);
      if (tEnd > Math.max(tStart, cap)) tracks.push([Math.max(tStart, cap), tEnd]);
    }
    return h('svg', {
      className: cx('m3e-progress', props.className), width: w, height: H, viewBox: '0 0 ' + w + ' ' + H, role: 'progressbar',
      'aria-label': props['aria-label'] || 'Progress', 'aria-valuemin': ind ? undefined : 0, 'aria-valuemax': ind ? undefined : 100,
      'aria-valuenow': ind ? undefined : Math.round(props.value * 100)
    },
      tracks.map(function (tr, i) { return h('path', { key: i, className: 'm3e-progress-track', d: 'M' + tr[0] + ' ' + cy + 'L' + tr[1] + ' ' + cy, strokeWidth: sw }); }),
      !ind ? h('circle', { className: 'm3e-progress-stop', cx: w - 2, cy: cy, r: 2 }) : null,
      active ? h('path', { className: 'm3e-progress-active', d: active, strokeWidth: sw }) : null);
  }
  function CircularProgress(props) {
    var wavy = !!props.wavy, ind = props.value == null, rm = reducedMotion();
    var S = wavy ? 48 : 40, sw = 4, c = S / 2, r = wavy ? (S - sw) / 2 - 1.6 - 2 : (S - sw) / 2;
    var t = useClock((ind || wavy) && !rm);
    var frac, start;
    if (ind) { frac = 0.12 + 0.6 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2 / 1.6)); start = t * 2 * Math.PI * 0.9 + (1 - Math.cos(t * Math.PI * 2 / 1.6)) * 1.2; }
    else { frac = Math.max(0, Math.min(1, props.value)); start = 0; }
    var base = -Math.PI / 2 + start;
    var gapA = (4 + sw / 2) / r;
    var aEnd = base + frac * 2 * Math.PI;
    function arc(a0, a1, waveOn) {
      if (a1 <= a0) return '';
      var circ = r, steps = Math.max(8, Math.ceil((a1 - a0) * r)), d = '';
      var waves = Math.round(2 * Math.PI * r / 15);
      for (var i = 0; i <= steps; i++) {
        var a = a0 + (a1 - a0) * (i / steps);
        var rr = circ + (waveOn ? 1.6 * Math.sin((a - base) * waves - t * 4) : 0);
        d += (i ? 'L' : 'M') + (c + Math.cos(a) * rr).toFixed(2) + ' ' + (c + Math.sin(a) * rr).toFixed(2);
      }
      return d;
    }
    var act = frac > 0.001 ? arc(base + (sw / 2) / r, aEnd - (sw / 2) / r, wavy) : '';
    var trk = frac < 0.999 ? arc(aEnd + gapA, base + 2 * Math.PI - gapA, false) : '';
    return h('svg', {
      className: cx('m3e-progress', props.className), width: S, height: S, viewBox: '0 0 ' + S + ' ' + S, role: 'progressbar',
      'aria-label': props['aria-label'] || 'Progress', 'aria-valuemin': ind ? undefined : 0, 'aria-valuemax': ind ? undefined : 100,
      'aria-valuenow': ind ? undefined : Math.round(frac * 100)
    },
      trk ? h('path', { className: 'm3e-progress-track', d: trk, strokeWidth: sw }) : null,
      act ? h('path', { className: 'm3e-progress-active', d: act, strokeWidth: sw }) : null);
  }
  function ProgressIndicator(props) {
    return (props.type || 'linear') === 'circular' ? h(CircularProgress, props) : h(LinearProgress, props);
  }

  /* ---------------- Slider ---------------- */
  function Slider(props) {
    var min = props.min != null ? props.min : 0, max = props.max != null ? props.max : 100, step = props.step || 0;
    var v = useControllable(props.value, props.defaultValue != null ? props.defaultValue : min, props.onChange);
    var track = useRef(null);
    var drag = useState(false);
    var w = props.width || 280;
    function clamp(x) {
      x = Math.max(min, Math.min(max, x));
      if (step) x = Math.round((x - min) / step) * step + min;
      return Math.round(x * 1000) / 1000;
    }
    function fromEvent(e) {
      var rect = track.current.getBoundingClientRect();
      return clamp(min + ((e.clientX - rect.left) / rect.width) * (max - min));
    }
    function down(e) {
      if (props.disabled) return;
      e.currentTarget.setPointerCapture(e.pointerId); drag[1](true); v[1](fromEvent(e));
    }
    function move(e) { if (drag[0]) v[1](fromEvent(e)); }
    function up() { drag[1](false); }
    function key(e) {
      var s = step || (max - min) / 100, nv = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') nv = v[0] + s;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') nv = v[0] - s;
      if (e.key === 'Home') nv = min; if (e.key === 'End') nv = max;
      if (nv != null) { e.preventDefault(); v[1](clamp(nv)); }
    }
    var p = (v[0] - min) / (max - min);
    var stops = [];
    if (step && props.showStops !== false) for (var s = min; s <= max + 1e-9; s += step) stops.push((s - min) / (max - min));
    return h('div', {
      className: cx('m3e-slider', props.className), 'data-dragging': drag[0] ? '' : undefined, 'data-disabled': props.disabled ? '' : undefined,
      style: { width: w, '--_p': p }
    },
      h('div', { className: 'm3e-slider-track', ref: track, onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up },
        h('span', { className: 'm3e-slider-active' }),
        h('span', { className: 'm3e-slider-inactive' }),
        stops.length ? stops.map(function (sp, i) { return h('span', { key: i, className: 'm3e-slider-stop', 'data-on': sp <= p + 1e-9 ? '' : undefined, style: { left: 'calc(6px + ' + sp + ' * (100% - 12px))' } }); })
          : h('span', { className: 'm3e-slider-stop', 'data-end': '' }),
        h('span', {
          className: 'm3e-slider-handle m3e-focus', tabIndex: props.disabled ? -1 : 0, role: 'slider',
          'aria-valuemin': min, 'aria-valuemax': max, 'aria-valuenow': v[0], 'aria-label': props['aria-label'] || 'Value',
          'aria-disabled': props.disabled ? 'true' : undefined, onKeyDown: key
        }, h('span', { className: 'm3e-slider-value label-large', 'aria-hidden': 'true' }, props.format ? props.format(v[0]) : String(step ? v[0] : Math.round(v[0]))))));
  }

  /* ---------------- Switch ---------------- */
  function Switch(props) {
    var st = useControllable(props.checked, !!props.defaultChecked, props.onChange);
    var on = !!st[0];
    var withIcon = props.icons === 'both' || (props.icons === 'selected' && on) || props.icons === true;
    return h('button', {
      type: 'button', role: 'switch', 'aria-checked': String(on), 'aria-label': props['aria-label'], disabled: props.disabled,
      className: cx('m3e-switch', 'm3e-focus', props.className), 'data-icon': withIcon ? '' : undefined,
      onClick: function () { st[1](!on); }
    }, h('span', { className: 'm3e-switch-handle' }, withIcon ? h(Icon, { name: on ? 'check' : 'close', size: 16 }) : null));
  }

  /* ---------------- Card ---------------- */
  function Card(props) {
    var variant = props.variant || 'filled';
    var Tag = props.onClick ? 'button' : 'div';
    var rest = omit(props, ['variant', 'className', 'children']);
    return h(Tag, Object.assign(Tag === 'button' ? { type: 'button' } : {}, rest, {
      className: cx('m3e-card', props.onClick ? 'm3e-focus' : null, props.className), 'data-variant': variant, 'data-interactive': props.onClick ? '' : undefined
    }), props.children);
  }

  var api = {
    Button: Button, IconButton: IconButton, ButtonGroup: ButtonGroup, SplitButton: SplitButton, FAB: FAB, FABMenu: FABMenu,
    Toolbar: Toolbar, NavigationBar: NavigationBar, LoadingIndicator: LoadingIndicator, ProgressIndicator: ProgressIndicator,
    Slider: Slider, Switch: Switch, Card: Card, Icon: Icon
  };
  window.M3E = Object.assign(window.M3E || {}, api);
})();
