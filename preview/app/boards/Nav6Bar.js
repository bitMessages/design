DC.board("Nav6Bar", [{"t":"el","tag":"div","props":[["data-theme",{"p":["theme"]}],["class",{"p":["rootClass"]}],["style",{"s":["position: relative; width: ",{"p":["rootW"]},"; height: 64px; font-family: var(--font-plain); color: var(--on-surface)"]}]],"kids":[{"t":"el","tag":"nav","props":[["aria-label","Main"],["ref",{"p":["barRef"]}],["class",{"p":["barClass"]}],["style",{"s":["position: absolute; left: ",{"p":["navL"]},"; top: 0; width: 296px; height: 64px"]}],["onPointerDown",{"p":["down"]}],["onPointerMove",{"p":["move"]}],["onPointerUp",{"p":["up"]}],["onPointerCancel",{"p":["cancel"]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"p":["indClass"]}],["style",{"s":["left: ",{"p":["indL"]},"; right: ",{"p":["indR"]},"; top: ",{"p":["indTop"]},"; bottom: ",{"p":["indTop"]},"; transition: ",{"p":["indT"]}]}]],"kids":[]},{"t":"el","tag":"div","props":[["role","tablist"],["aria-label","Main"],["aria-hidden",{"p":["tabsHidden"]}],["style",{"s":["display: flex; position: relative; z-index: 1; pointer-events: ",{"p":["tabsPE"]}]}]],"kids":[{"t":"for","list":{"p":["items"]},"as":"it","kids":[{"t":"el","tag":"button","props":[["type","button"],["role","tab"],["class",{"p":["it","cls"]}],["aria-selected",{"p":["it","selected"]}],["aria-label",{"p":["it","aria"]}],["tabindex",{"p":["it","tabindex"]}],["style",{"s":["width: 72px; height: 56px; transform: ",{"p":["it","tx"]},"; opacity: ",{"p":["it","op"]}]}],["onClick",{"p":["it","click"]}]],"kids":[{"t":"el","tag":"span","props":[["class","n6-ic"],["aria-hidden","true"]],"kids":[{"t":"el","tag":"span","props":[["class",{"p":["it","anim"]}],["style","display: inline-flex"]],"kids":[{"t":"if","value":{"p":["it","bubbles"]},"kids":[{"t":"el","tag":"span","props":[["class",{"p":["it","cbCls"]}]],"kids":[{"t":"el","tag":"i","props":[["class","b"]],"kids":[]},{"t":"el","tag":"i","props":[["class","s"]],"kids":[]}]}]},{"t":"if","value":{"p":["it","glyph"]},"kids":[{"t":"el","tag":"span","props":[["class",{"p":["it","iconCls"]}]],"kids":[{"t":"text","parts":[{"p":["it","icon"]}]}]}]}]},{"t":"if","value":{"p":["it","badge"]},"kids":[{"t":"el","tag":"span","props":[["class","n6-badge"]],"kids":[{"t":"text","parts":[{"p":["it","badge"]}]}]}]}]}]}]}]}]},{"t":"if","value":{"p":["hasSearch"]},"kids":[{"t":"el","tag":"div","props":[["class",{"p":["bsClass"]}],["role","search"],["style",{"p":["bsPos"]}]],"kids":[{"t":"if","value":{"p":["bsClosed"]},"kids":[{"t":"el","tag":"button","props":[["type","button"],["class","n6-bs-btn body-large"],["aria-label",{"p":["searchAria"]}],["aria-expanded","false"],["onClick",{"p":["openSearch"]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["aria-hidden","true"]],"kids":["search"]},{"t":"el","tag":"span","props":[],"kids":[{"t":"text","parts":[{"p":["placeholder"]}]}]}]}]},{"t":"if","value":{"p":["bsOpen"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["aria-hidden","true"],["style","flex: none; margin-left: 13px; color: var(--on-surface-variant)"]],"kids":["search"]},{"t":"el","tag":"input","props":[["class","n6-in body-large"],["ref",{"p":["inRef"]}],["type","search"],["enterkeyhint","search"],["aria-label",{"p":["searchAria"]}],["placeholder",{"p":["placeholder"]}],["value",{"p":["query"]}],["onChange",{"p":["typeQ"]}],["onKeyDown",{"p":["keyQ"]}],["style",{"s":["padding: 0 4px 0 10px; opacity: ",{"p":["fieldO"]}]}]],"kids":[]},{"t":"if","value":{"p":["query"]},"kids":[{"t":"el","tag":"button","props":[["type","button"],["class","n6-ib"],["aria-label","Clear search"],["onClick",{"p":["clearQ"]}],["style","width: 44px; height: 46px"]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["aria-hidden","true"]],"kids":["cancel"]}]}]}]}]}]},{"t":"if","value":{"p":["closeOn"]},"kids":[{"t":"el","tag":"button","props":[["type","button"],["class","n6-bs-close"],["aria-label",{"p":["closeAria"]}],["onClick",{"p":["closeSearch"]}]],"kids":[]}]},{"t":"if","value":{"p":["tip"]},"kids":[{"t":"el","tag":"div","props":[["class","n6-tip title-small"],["aria-hidden","true"],["style",{"s":["left: ",{"p":["tipX"]}]}]],"kids":[{"t":"text","parts":[{"p":["tip"]}]}]}]}]}], function (DCLogic, React) {
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { cur: null, drag: null, press: null, longTip: false, play: null, moveFrom: null }; this.el = null; this.skipClick = false; this.timer = null; }
  componentWillUnmount() { clearTimeout(this.timer); }
  componentDidUpdate() { const s = this.props.search ?? 'none'; if (s === 'open' && this.prevFocus !== 'open' && this.input && this.props.interactive) { const el = this.input; setTimeout(() => { try { el.focus(); } catch (x) {} }, 60); } this.prevFocus = s; }
  renderVals() {
    const T = [
      { id: 'chats', label: 'Chats', icon: 'chat' },
      { id: 'people', label: 'People', icon: 'person' },
      { id: 'outbox', label: 'Outbox', icon: 'outbox' },
      { id: 'settings', label: 'Settings', icon: 'settings' }
    ];
    const ix = (id) => Math.max(0, T.findIndex((t) => t.id === id));
    const live = !!this.props.interactive;
    const st = this.state;
    const mode = live ? (st.drag != null ? 'drag' : (st.longTip ? 'longpress' : (st.press != null ? 'pressed' : 'idle'))) : (this.props.mode ?? 'idle');
    const selId = (live && st.cur) ? st.cur : (this.props.sel ?? 'chats');
    const sel = ix(selId);
    const at = live ? (st.drag != null ? st.drag : (st.press != null ? st.press : sel)) : Math.min(3, Math.max(0, Number(this.props.at ?? 1)));
    const near = Math.round(at);
    const badge = Number(this.props.badge ?? 1);
    const rm = !!this.props.rm;
    const W = 296, S = 72, P = 4;
    // Search as the app has it: a 48 dp glass pill 8 dp over the tabs, 16 dp from the screen edges (358 dp).
    // Opening slides it 64 dp down into the tabs' row and gives 56 dp at the start to the Close circle, which is the folded tab group.
    const sMode = this.props.search ?? 'none';
    const wide = sMode !== 'none';
    const hasSearch = wide && sMode !== 'hidden';
    const NL = wide ? 31 : 0; // the 296 dp tab group is centred in 358 dp
    const sp = { none: 0, hidden: 0, button: 0, opening: 0.5, open: 1, back: 0.6 }[sMode] ?? 0;
    const lerp = (a, b) => a + (b - a) * sp;
    const searching = sp > 0;
    const sToggled = this.prevS !== undefined && this.prevS !== sMode;
    this.prevS = sMode;

    // Indicator edges (left and right are animated on their own springs).
    const G = 4; // pill inset inside its slot: 64 x 44 pill in a 72 x 56 slot
    let L = P + sel * S + G, R = W - (P + (sel + 1) * S) + G, trans = 'none';
    const fromIx = live ? (st.moveFrom != null ? st.moveFrom : sel) : ix(this.props.from ?? 'chats');
    if (mode === 'drag') { L = P + at * S + G; R = W - (P + at * S + S) + G; trans = 'none'; }
    else if (mode === 'longpress') { L = P + near * S + G; R = W - (P + (near + 1) * S) + G; }
    else if (mode === 'stretch') { const a = Math.min(fromIx, sel), b = Math.max(fromIx, sel); L = P + a * S + G; R = W - (P + (b + 1) * S) + G; }
    else if (!rm) {
      const right = sel >= fromIx;
      const lead = 'var(--duration-expressive-fast-spatial) var(--easing-expressive-fast-spatial)';
      const trail = 'var(--duration-expressive-default-spatial) var(--easing-expressive-default-spatial)';
      trans = right ? ('left ' + trail + ', right ' + lead + ', transform 350ms') : ('left ' + lead + ', right ' + trail + ', transform 350ms');
      if (live && st.snap) trans = 'left ' + lead + ', right ' + lead + ', transform 350ms';
    }
    let indTop = 10;
    if (searching) {
      // The pill becomes the 48 dp close circle at the bar's left end.
      L = lerp(L, -NL); R = lerp(R, W - 48 + NL); indTop = lerp(10, 8);
    }
    if (sToggled && !rm) { const d = 'var(--duration-expressive-default-spatial) var(--easing-expressive-default-spatial)'; trans = 'left ' + d + ', right ' + d + ', top ' + d + ', bottom ' + d + ', transform 350ms'; }

    const select = (i) => {
      const id = T[i].id;
      const prev = ix((st.cur) || (this.props.sel ?? 'chats'));
      this.setState({ cur: id, moveFrom: prev, play: (i !== prev) ? id + ':' + Date.now() : st.play, drag: null, press: null, longTip: false, snap: false });
      if (this.props.onSelect) this.props.onSelect(id);
    };
    const slotAt = (clientX) => {
      if (!this.el) return 0;
      const r = this.el.getBoundingClientRect();
      const k = r.width / W;
      return Math.min(3, Math.max(0, ((clientX - r.left) / k - P - S / 2) / S));
    };

    const items = T.map((t, i) => {
      const isSel = (mode === 'drag' || mode === 'longpress') ? (i === near) : (i === sel);
      const cls = ['n6-it'];
      if (isSel) cls.push('sel');
      if (mode === 'pressed' && i === near) cls.push('pr');
      if ((mode === 'drag' || mode === 'longpress') && i === near) cls.push('under');
      if (mode === 'focus' && i === near) cls.push('foc');
      const playing = live ? (st.play && st.play.split(':')[0] === t.id) : false;
      const failed = t.id === 'outbox' && badge > 0;
      return {
        cls: cls.join(' '),
        selected: String(i === sel),
        aria: failed ? ('Outbox, ' + badge + ' failed') : t.label,
        icon: t.icon,
        iconCls: 'n6i' + (isSel ? ' f' : ''),
        bubbles: t.id === 'chats',
        glyph: t.id !== 'chats',
        cbCls: 'n6-cb' + (isSel ? ' f' : ''),
        anim: playing && !rm ? ('n6-a-' + t.id) : '',
        badge: failed ? String(badge) : '',
        tx: (searching && i === sel) ? ('translateX(' + Math.round(lerp(0, 24 - NL - (P + sel * S + S / 2))) + 'px)') : 'none',
        op: searching ? (i === sel ? '1' : String(Math.max(0, 1 - sp * 2))) : '1',
        tabindex: searching ? '-1' : '0',
        click: () => { if (this.skipClick) { this.skipClick = false; return; } if (live) select(i); else if (this.props.onSelect) this.props.onSelect(t.id); }
      };
    });

    // Name bubble: while sliding it follows the lens; on a hold it sits over the held tab.
    const tipIx = (mode === 'longpress' || mode === 'drag') ? near : -1;
    const tipCenter = mode === 'drag' ? (P + at * S + S / 2) : (P + near * S + S / 2);
    return {
      theme: this.props.theme ?? 'light',
      rootW: wide ? '358px' : '296px', navL: NL + 'px',
      indTop: indTop + 'px',
      tabsHidden: String(searching), tabsPE: searching ? 'none' : 'auto',
      closeOn: sMode === 'open' || sMode === 'back',
      closeAria: 'Close search, back to ' + T[sel].label,
      closeSearch: () => { if (this.props.onSearch) this.props.onSearch('close'); },
      hasSearch,
      bsClass: 'n6-bs n6-glass',
      bsPos: 'left: ' + Math.round(lerp(0, 56)) + 'px; transform: translateY(' + Math.round(lerp(0, 64)) + 'px)',
      bsClosed: sMode === 'button' || sMode === 'opening',
      bsOpen: sMode === 'open' || sMode === 'back',
      searchAria: this.props.placeholder ?? 'Search chats',
      placeholder: this.props.placeholder ?? 'Search chats',
      query: this.props.query ?? '',
      fieldO: sMode === 'back' ? '0.6' : '1',
      openSearch: () => { if (this.props.onSearch) this.props.onSearch('open'); },
      inRef: (el) => { this.input = el; },
      typeQ: (e) => { if (this.props.onSearch) this.props.onSearch('q:' + e.target.value); },
      keyQ: (e) => { if (e.key === 'Escape') { e.preventDefault(); if (this.props.onSearch) this.props.onSearch('close'); } },
      clearQ: () => { if (this.props.onSearch) this.props.onSearch('q:'); if (this.input) this.input.focus(); },
      rootClass: rm ? 'rm' : '',
      barClass: 'n6-bar' + ((this.props.platform ?? 'android') === 'ios' ? ' ios' : '') + (this.props.solid ? ' solid' : ''),
      indClass: 'n6-ind' + ((mode === 'drag' || mode === 'longpress') ? ' lens' : ''),
      indL: L + 'px', indR: R + 'px', indT: trans,
      items,
      tip: tipIx >= 0 ? T[tipIx].label : '',
      tipX: (tipCenter + NL) + 'px',
      barRef: (el) => { this.el = el; },
      down: (e) => {
        if (!live || e.button > 0) return;
        const i = Math.round(slotAt(e.clientX));
        this.startX = e.clientX; this.moved = false;
        try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {}
        this.setState({ press: i, longTip: false });
        clearTimeout(this.timer);
        this.timer = setTimeout(() => { if (!this.moved) this.setState({ longTip: true }); }, 400);
      },
      move: (e) => {
        if (!live || this.state.press == null) return;
        if (!this.moved && Math.abs(e.clientX - this.startX) > 8) { this.moved = true; clearTimeout(this.timer); this.setState({ longTip: false }); }
        if (this.moved) this.setState({ drag: slotAt(e.clientX) });
      },
      up: (e) => {
        if (!live || this.state.press == null) return;
        clearTimeout(this.timer);
        this.skipClick = true;
        setTimeout(() => { this.skipClick = false; }, 0);
        if (this.state.drag != null) { const i = Math.round(this.state.drag); this.setState({ snap: true }); select(i); this.setState({ snap: true }); return; }
        if (this.state.longTip) { this.setState({ press: null, longTip: false }); return; }
        select(this.state.press);
      },
      cancel: () => { clearTimeout(this.timer); this.setState({ press: null, drag: null, longTip: false }); }
    };
  }
}
return Component;
});
