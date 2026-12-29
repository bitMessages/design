DC.board("Bar7", [{"t":"el","tag":"div","props":[["data-theme",{"p":["theme"]}],["class",{"p":["root"]}],["style","width: 358px; height: 120px"]],"kids":[{"t":"el","tag":"div","props":[["class","r7-bar"]],"kids":[{"t":"if","value":{"p":["hasField"]},"kids":[{"t":"el","tag":"div","props":[["class",{"p":["fieldCls"]}],["role","search"]],"kids":[{"t":"if","value":{"p":["closed"]},"kids":[{"t":"el","tag":"button","props":[["type","button"],["class","r7-fbtn body-large"],["aria-label",{"p":["placeholder"]}],["aria-expanded","false"],["onClick",{"p":["open"]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["aria-hidden","true"]],"kids":["search"]},{"t":"el","tag":"span","props":[],"kids":[{"t":"text","parts":[{"p":["placeholder"]}]}]}]}]},{"t":"if","value":{"p":["opened"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["aria-hidden","true"],["style","flex: none; margin-left: 13px; color: var(--on-surface-variant)"]],"kids":["search"]},{"t":"el","tag":"input","props":[["class","r7-in body-large"],["ref",{"p":["inRef"]}],["type","search"],["enterkeyhint","search"],["aria-label",{"p":["placeholder"]}],["placeholder",{"p":["placeholder"]}],["value",{"p":["query"]}],["onChange",{"p":["typeQ"]}],["onKeyDown",{"p":["keyQ"]}]],"kids":[]},{"t":"if","value":{"p":["query"]},"kids":[{"t":"el","tag":"button","props":[["type","button"],["class","n6-ib"],["aria-label","Clear search"],["onClick",{"p":["clearQ"]}],["style","height: 46px"]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["aria-hidden","true"]],"kids":["cancel"]}]}]}]}]}]},{"t":"if","value":{"p":["hasCreate"]},"kids":[{"t":"el","tag":"button","props":[["type","button"],["class",{"p":["crCls"]}],["aria-label","New message or new group"],["aria-haspopup","dialog"],["tabindex",{"p":["crTab"]}],["aria-hidden",{"p":["crHid"]}],["onClick",{"p":["create"]}]],"kids":[{"t":"el","tag":"span","props":[["aria-hidden","true"]],"kids":[{"t":"el","tag":"i","props":[["class","r7-plus"]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"]],"kids":["add"]}]}]}]}]},{"t":"el","tag":"nav","props":[["aria-label","Main"],["class",{"s":[{"p":["navCls"]}," r7-tabs"]}],["style","position: absolute"]],"kids":[{"t":"el","tag":"div","props":[["class","n6-ind"],["style",{"s":["left: ",{"p":["indL"]},"; right: ",{"p":["indR"]},"; top: ",{"p":["indT"]},"; bottom: ",{"p":["indT"]},"; transition: ",{"p":["indTr"]}]}]],"kids":[]},{"t":"el","tag":"div","props":[["role","tablist"],["aria-label","Main"],["aria-hidden",{"p":["tabsHid"]}],["style",{"s":["display: flex; position: relative; z-index: 1; pointer-events: ",{"p":["tabsPE"]}]}]],"kids":[{"t":"for","list":{"p":["items"]},"as":"it","kids":[{"t":"el","tag":"button","props":[["type","button"],["role","tab"],["class",{"p":["it","cls"]}],["aria-selected",{"p":["it","on"]}],["aria-label",{"p":["it","label"]}],["tabindex",{"p":["it","tab"]}],["onClick",{"p":["it","pick"]}],["style",{"s":["width: 72px; height: 56px; transform: ",{"p":["it","tx"]},"; opacity: ",{"p":["it","op"]}]}]],"kids":[{"t":"el","tag":"span","props":[["class","n6-ic"],["aria-hidden","true"]],"kids":[{"t":"if","value":{"p":["it","bub"]},"kids":[{"t":"el","tag":"span","props":[["class",{"p":["it","cb"]}]],"kids":[{"t":"el","tag":"i","props":[["class","b"]],"kids":[]},{"t":"el","tag":"i","props":[["class","s"]],"kids":[]}]}]},{"t":"if","value":{"p":["it","gly"]},"kids":[{"t":"el","tag":"span","props":[["class",{"p":["it","ic"]}]],"kids":[{"t":"text","parts":[{"p":["it","icon"]}]}]}]}]}]}]}]}]},{"t":"if","value":{"p":["opened"]},"kids":[{"t":"el","tag":"button","props":[["type","button"],["class","r7-close"],["aria-label","Close search"],["onClick",{"p":["close"]}]],"kids":[]}]}]}]}], function (DCLogic, React) {
class Component extends DCLogic {
  componentDidUpdate(p) { if (this.props.interactive && this.props.search === 'open' && p.search !== 'open' && this.input) { const el = this.input; setTimeout(() => { try { el.focus({ preventScroll: true }); } catch (x) {} }, 80); } }
  renderVals() {
    const T = [['chats', 'Chats', 'chat'], ['people', 'People', 'person'], ['outbox', 'Outbox', 'outbox'], ['settings', 'Settings', 'settings']];
    const sel = Math.max(0, T.findIndex((t) => t[0] === (this.props.sel ?? 'chats')));
    const mode = this.props.search ?? 'closed';
    const o = mode === 'open';
    const rm = !!this.props.rm;
    const q = this.props.query ?? '';
    const fire = (e) => { if (this.props.onSearch) this.props.onSearch(e); };
    const hasField = mode !== 'none' && sel < 2;
    const cr = this.props.create ?? 'rest';
    const hasNew = sel === 0 && cr !== 'none';
    const L = o ? -31 : 4 + sel * 72 + 4, R = o ? 296 - 17 : 296 - (4 + (sel + 1) * 72) + 4;
    const d = 'var(--duration-expressive-default-spatial) var(--easing-expressive-default-spatial)';
    return {
      theme: this.props.theme ?? 'light', root: rm ? 'rm' : '',
      hasField, closed: !o, opened: o && hasField, fieldCls: 'r7-field' + (hasNew ? ' cr' : '') + (o ? ' open' : ''),
      placeholder: this.props.placeholder ?? (sel === 1 ? 'Search people' : 'Search chats'), query: q,
      hasCreate: sel < 2 && mode !== 'none' && cr !== 'none', crCls: 'r7-create' + (o || !hasNew ? ' off' : '') + (cr === 'pressed' ? ' pr' : '') + (cr === 'open' ? ' go' : ''), crTab: o || !hasNew ? '-1' : '0', crHid: String(o || !hasNew),
      create: () => { if (this.props.onCreate) this.props.onCreate(); },
      open: () => fire('open'), close: () => fire('close'), typeQ: (e) => fire('q:' + e.target.value), clearQ: () => { fire('q:'); if (this.input) this.input.focus(); },
      keyQ: (e) => { if (e.key === 'Escape') { e.preventDefault(); fire('close'); } },
      inRef: (el) => { this.input = el; },
      navCls: 'n6-bar' + ((this.props.platform ?? 'android') === 'ios' ? ' ios' : ''),
      indL: L + 'px', indR: R + 'px', indT: o ? '8px' : '10px', indTr: rm ? 'none' : ['left', 'right', 'top', 'bottom'].map((x) => x + ' ' + d).join(', '),
      tabsHid: String(o), tabsPE: o ? 'none' : 'auto',
      items: T.map((t, i) => ({ label: t[1], icon: t[2], on: String(i === sel), cls: 'n6-it' + (i === sel ? ' sel' : ''), bub: i === 0, gly: i !== 0, cb: 'n6-cb' + (i === sel ? ' f' : ''), ic: 'n6i' + (i === sel ? ' f' : ''), tab: o ? '-1' : '0', op: o && i !== sel ? '0' : '1', tx: o && i === sel ? 'translateX(' + (-31 + 24 - (4 + i * 72 + 36)) + 'px)' : 'none', pick: () => { if (this.props.onSelect) this.props.onSelect(t[0]); } }))
    };
  }
}
return Component;
});
