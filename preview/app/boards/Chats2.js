DC.board("Chats2", [{"t":"el","tag":"div","props":[["data-theme",{"p":["theme"]}],["style","width: 390px; height: 844px; position: relative; overflow: hidden; background: var(--surface); color: var(--on-surface); font-family: var(--font-plain); display: flex; flex-direction: column"]],"kids":[{"t":"el","tag":"div","props":[["style",{"s":["height: ",{"p":["insetTop"]},"; flex: none"]}]],"kids":[]},{"t":"if","value":{"p":["select"]},"kids":[{"t":"el","tag":"div","props":[["style","height: 64px; flex: none; box-sizing: border-box; padding: 0 4px; display: flex; align-items: center; gap: 0; background: var(--surface-container)"]],"kids":[{"t":"global","props":[["variant","tonal"],["icon","close"],["aria-label","Cancel selection"]],"kids":[],"name":"M3E.IconButton"},{"t":"el","tag":"h1","props":[["class","title-large"],["style","margin: 0 0 0 4px; flex-grow: 1"]],"kids":["2 selected"]},{"t":"global","props":[["variant","tonal"],["icon","push_pin"],["aria-label","Pin"]],"kids":[],"name":"M3E.IconButton"},{"t":"global","props":[["variant","tonal"],["icon","notifications_off"],["aria-label","Mute"]],"kids":[],"name":"M3E.IconButton"},{"t":"global","props":[["variant","tonal"],["icon","archive"],["aria-label","Archive"]],"kids":[],"name":"M3E.IconButton"},{"t":"global","props":[["variant","tonal"],["icon","delete"],["aria-label","Delete"]],"kids":[],"name":"M3E.IconButton"}]}]},{"t":"if","value":{"p":["header"]},"kids":[{"t":"el","tag":"div","props":[["class","n6-hz n6-hz-t"],["aria-hidden","true"],["style",{"s":["height: ",{"p":["hzTopH"]},"; z-index: 2"]}]],"kids":[]},{"t":"el","tag":"div","props":[["class","c2-bar"],["style",{"s":["background: ",{"p":["barBg"]}]}]],"kids":[{"t":"el","tag":"h1","props":[["style","margin: 0; display: flex; min-width: 0"]],"kids":[{"t":"el","tag":"button","props":[["type","button"],["class","c2-title"],["data-proto-local",""],["aria-label","bitMessages. Long press to start the emergency wipe"],["onPointerDown",{"p":["holdDown"]}],["onPointerUp",{"p":["holdUp"]}],["onPointerCancel",{"p":["holdUp"]}],["onPointerLeave",{"p":["holdUp"]}],["onContextMenu",{"p":["noMenu"]}],["onKeyDown",{"p":["holdKey"]}],["onKeyUp",{"p":["holdKeyUp"]}]],"kids":[{"t":"el","tag":"span","props":[["class","emphasized-title-large"],["style","color: var(--on-surface)"]],"kids":["bitMessages"]},{"t":"el","tag":"span","props":[["class","c2-fill emphasized-title-large"],["aria-hidden","true"],["style",{"s":["width: ",{"p":["fillW"]}]}]],"kids":["bitMessages"]}]}]},{"t":"el","tag":"span","props":[["style","flex-grow: 1"]],"kids":[]},{"t":"el","tag":"button","props":[["type","button"],["class","n6-chip n6-glass"],["aria-label",{"p":["net","aria"]}],["onClick",{"p":["goNet"]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["aria-hidden","true"],["style",{"s":["color: ",{"p":["net","iconColor"]}]}]],"kids":[{"t":"text","parts":[{"p":["net","icon"]}]}]},{"t":"el","tag":"span","props":[["class","label-large"],["aria-hidden","true"],["style",{"s":["color: ",{"p":["net","textColor"]}]}]],"kids":[{"t":"text","parts":[{"p":["net","text"]}]}]}]}]}]},{"t":"el","tag":"div","props":[["style",{"s":["flex-grow: 1; min-height: 0; overflow: hidden; display: flex; flex-direction: column; transform: translateY(",{"p":["listY"]},")"]}]],"kids":[{"t":"if","value":{"p":["btOff"]},"kids":[{"t":"el","tag":"div","props":[["class","c2-in"],["style","padding: 4px 16px 8px"]],"kids":[{"t":"global","props":[["variant","filled"]],"kids":[{"t":"el","tag":"div","props":[["style","display: flex; gap: 12px; align-items: flex-start"]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["aria-hidden","true"],["style","color: var(--error)"]],"kids":["bluetooth_disabled"]},{"t":"el","tag":"div","props":[["style","display: flex; flex-direction: column; gap: 4px; flex-grow: 1"]],"kids":[{"t":"el","tag":"span","props":[["class","title-small"]],"kids":["Bluetooth is off"]},{"t":"el","tag":"span","props":[["class","body-medium"],["style","color: var(--on-surface-variant)"]],"kids":["The app cannot find people or send messages without Bluetooth."]},{"t":"el","tag":"div","props":[["style","padding-top: 8px"]],"kids":[{"t":"global","props":[["variant","filled"],["size","s"],["icon","bluetooth"]],"kids":["Turn on Bluetooth"],"name":"M3E.Button"}]}]}]}],"name":"M3E.Card"}]}]},{"t":"for","list":{"p":["rows"]},"as":"r","kids":[{"t":"el","tag":"div","props":[["class","c2-in"],["style",{"s":["position: relative; overflow: hidden; --i: ",{"p":["r","i"]}]}]],"kids":[{"t":"el","tag":"button","props":[["type","button"],["class","hm-row"],["aria-label",{"p":["r","aria"]}],["aria-pressed",{"p":["r","pressed"]}],["onClick",{"p":["r","open"]}],["style",{"s":["position: relative; min-height: ",{"p":["r","minH"]},"; background: ",{"p":["r","rowBg"]}]}]],"kids":[{"t":"el","tag":"span","props":[["style","width: 40px; height: 40px; flex: none; position: relative"],["aria-hidden","true"]],"kids":[{"t":"if","value":{"p":["r","selected"]},"kids":[{"t":"el","tag":"span","props":[["style","width: 40px; height: 40px; border-radius: var(--corner-full); background: var(--primary); color: var(--on-primary); display: flex; align-items: center; justify-content: center"]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"]],"kids":["check"]}]}]},{"t":"if","value":{"p":["r","notSelected"]},"kids":[{"t":"if","value":{"p":["r","tileOn"]},"kids":[{"t":"el","tag":"span","props":[["class","title-medium"],["style",{"s":["width: 40px; height: 40px; border-radius: var(--corner-full); background: ",{"p":["r","avBg"]},"; color: ",{"p":["r","avFg"]},"; display: flex; align-items: center; justify-content: center"]}]],"kids":[{"t":"text","parts":[{"p":["r","initials"]}]},{"t":"if","value":{"p":["r","iconOn"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["data-fill",""]],"kids":[{"t":"text","parts":[{"p":["r","avIcon"]}]}]}]}]}]},{"t":"if","value":{"p":["r","avOn"]},"kids":[{"t":"board","props":[["seed",{"p":["r","seed"]}],["pkey",{"p":["r","pkey"]}],["group",{"p":["r","group"]}],["letter",{"p":["r","name"]}],["size","40"],["theme",{"p":["theme"]}],["label",""]],"kids":[],"name":"Av"}]},{"t":"if","value":{"p":["r","reachable"]},"kids":[{"t":"el","tag":"span","props":[["style","position: absolute; right: -4px; bottom: -4px; width: 24px; height: 24px; box-sizing: border-box; border: 2px solid var(--surface); border-radius: var(--corner-full); background: var(--surface-container-highest); color: var(--on-surface-variant); display: flex; align-items: center; justify-content: center"]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"]],"kids":["radar"]}]}]}]}]},{"t":"el","tag":"span","props":[["style","flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"],["aria-hidden","true"]],"kids":[{"t":"el","tag":"span","props":[["style","display: flex; align-items: center; column-gap: 6px"]],"kids":[{"t":"el","tag":"span","props":[["class",{"p":["r","nameClass"]}],["style","white-space: nowrap; overflow: hidden; text-overflow: ellipsis"]],"kids":[{"t":"text","parts":[{"p":["r","name"]}]}]},{"t":"if","value":{"p":["r","group"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["style","color: var(--on-surface-variant)"]],"kids":["group"]}]},{"t":"if","value":{"p":["r","muted"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["style","color: var(--on-surface-variant)"]],"kids":["notifications_off"]}]},{"t":"el","tag":"span","props":[["style","flex-grow: 1"]],"kids":[]},{"t":"if","value":{"p":["r","pin"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i16"],["style","color: var(--on-surface-variant)"]],"kids":["push_pin"]}]},{"t":"el","tag":"span","props":[["class",{"p":["r","timeClass"]}],["style",{"s":["color: ",{"p":["r","timeColor"]}]}]],"kids":[{"t":"text","parts":[{"p":["r","time"]}]}]}]},{"t":"el","tag":"span","props":[["style","display: flex; align-items: center; gap: 6px"]],"kids":[{"t":"if","value":{"p":["r","mine"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["style",{"s":["color: ",{"p":["r","stColor"]}]}]],"kids":[{"t":"text","parts":[{"p":["r","stIcon"]}]}]}]},{"t":"el","tag":"span","props":[["class",{"p":["r","prevClass"]}],["style",{"s":["flex-grow: 1; min-width: 0; color: ",{"p":["r","prevColor"]},"; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"]}]],"kids":[{"t":"text","parts":[{"p":["r","preview"]}]}]},{"t":"if","value":{"p":["r","unread"]},"kids":[{"t":"el","tag":"span","props":[["class","emphasized-label-small"],["style",{"s":["min-width: 20px; height: 20px; box-sizing: border-box; padding: 0 6px; border-radius: var(--corner-full); background: ",{"p":["r","badgeBg"]},"; color: ",{"p":["r","badgeFg"]},"; display: flex; align-items: center; justify-content: center"]}]],"kids":[{"t":"text","parts":[{"p":["r","unread"]}]}]}]},{"t":"if","value":{"p":["r","chev"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["style","color: var(--on-surface-variant)"]],"kids":["chevron_right"]}]}]}]}]}]}]}]},{"t":"if","value":{"p":["wipeOn"]},"kids":[{"t":"el","tag":"div","props":[["role","alert"],["aria-live","assertive"],["class","anim-snack"],["data-proto-local",""],["style",{"s":["position: absolute; left: 16px; right: 16px; bottom: ",{"p":["snackBottom"]},"; z-index: 8; box-sizing: border-box; overflow: hidden; border-radius: var(--corner-extra-small); background: var(--inverse-surface); color: var(--inverse-on-surface); box-shadow: var(--elevation-level3)"]}]],"kids":[{"t":"el","tag":"div","props":[["style","min-height: 68px; box-sizing: border-box; padding: 10px 8px 10px 12px; display: flex; align-items: center; gap: 12px"]],"kids":[{"t":"el","tag":"span","props":[["class",{"s":["emphasized-title-large ",{"p":["buzzCls"]}]}],["aria-hidden","true"],["style","width: 40px; height: 40px; flex: none; box-sizing: border-box; border: 3px solid var(--error); border-radius: var(--corner-full); display: flex; align-items: center; justify-content: center"]],"kids":[{"t":"text","parts":[{"p":["count"]}]}]},{"t":"el","tag":"span","props":[["style","flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"]],"kids":[{"t":"el","tag":"span","props":[["class","title-small"]],"kids":[{"t":"text","parts":[{"p":["wipeTitle"]}]}]},{"t":"el","tag":"span","props":[["class","body-small"],["style","opacity: 0.8"]],"kids":[{"t":"text","parts":[{"p":["wipeBody"]}]}]}]},{"t":"if","value":{"p":["canCancel"]},"kids":[{"t":"el","tag":"button","props":[["type","button"],["class","c2-act label-large"],["onClick",{"p":["cancelWipe"]}],["aria-label","Cancel. Nothing will be erased"]],"kids":["Cancel"]}]}]},{"t":"el","tag":"div","props":[["aria-hidden","true"],["style","height: 4px; background: color-mix(in srgb, var(--error) 30%, transparent)"]],"kids":[{"t":"el","tag":"div","props":[["style",{"s":["width: ",{"p":["leftPct"]},"; height: 100%; background: var(--error)"]}]],"kids":[]}]}]}]},{"t":"if","value":{"p":["snack"]},"kids":[{"t":"el","tag":"div","props":[["role","status"],["class","anim-snack"],["style",{"s":["position: absolute; left: 16px; right: 16px; bottom: ",{"p":["snackBottom"]},"; z-index: 8; min-height: 48px; box-sizing: border-box; padding: 14px 16px; display: flex; align-items: center; border-radius: var(--corner-extra-small); background: var(--inverse-surface); color: var(--inverse-on-surface); box-shadow: var(--elevation-level3)"]}]],"kids":[{"t":"el","tag":"span","props":[["class","body-medium"]],"kids":[{"t":"text","parts":[{"p":["snack"]}]}]}]}]},{"t":"if","value":{"p":["showFab"]},"kids":[{"t":"global","props":[["items",{"p":["fabItems"]}],["icon","add"],["aria-label","New chat, new group or scan QR code"]],"kids":[],"name":"M3E.FABMenu","style":{"s":["position: absolute; right: 16px; bottom: ",{"p":["fabBottom"]}]}}]},{"t":"el","tag":"div","props":[["class","n6-hz n6-hz-b"],["aria-hidden","true"],["style",{"s":["height: ",{"p":["hzBotH"]},"; z-index: 2"]}]],"kids":[]},{"t":"el","tag":"div","props":[["style",{"s":["position: absolute; left: 19px; bottom: ",{"p":["barBottom"]},"; z-index: 5; transform: translateY(",{"p":["barY"]},")"]}],["aria-hidden",{"p":["barHidden"]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["platform",{"p":["platform"]}],["sel","chats"],["mode","idle"],["badge",{"p":["failedN"]}],["search",{"p":["barSearch"]}],["query",{"p":["barQ"]}],["placeholder","Search chats"],["onSearch",{"p":["onSearch"]}],["onSelect",{"p":["onTabSel"]}]],"kids":[],"name":"Nav6Bar"}]},{"t":"if","value":{"p":["kbOn"]},"kids":[{"t":"el","tag":"div","props":[["class","fb-kb label-large"],["aria-hidden","true"],["style",{"s":["height: ",{"p":["kbH"]},"; z-index: 4"]}]],"kids":["Keyboard"]}]},{"t":"if","value":{"p":["netSheet"]},"kids":[{"t":"el","tag":"button","props":[["type","button"],["aria-label","Close network details"],["onClick",{"p":["closeNet"]}],["class","anim-fade"],["style","all: unset; position: absolute; inset: 0; z-index: 9; background: var(--scrim); opacity: 0.32; cursor: pointer"]],"kids":[]},{"t":"el","tag":"div","props":[["role","dialog"],["aria-modal","true"],["aria-label","Network details"],["class","anim-sheet"],["style",{"s":["position: absolute; left: 0; right: 0; bottom: 0; z-index: 10; box-sizing: border-box; padding: 0 0 ",{"p":["sheetPad"]},"; border-radius: 28px 28px 0 0; background: var(--surface-container-low); box-shadow: var(--elevation-level1)"]}]],"kids":[{"t":"el","tag":"div","props":[["style","height: 36px; display: flex; align-items: center; justify-content: center"],["aria-hidden","true"]],"kids":[{"t":"el","tag":"span","props":[["style","width: 32px; height: 4px; border-radius: var(--corner-full); background: var(--on-surface-variant); opacity: 0.4"]],"kids":[]}]},{"t":"el","tag":"h2","props":[["class","headline-small"],["style","margin: 0; padding: 0 24px 8px"]],"kids":["Network"]},{"t":"for","list":{"p":["netRows"]},"as":"n","kids":[{"t":"el","tag":"div","props":[["style","min-height: 56px; box-sizing: border-box; padding: 8px 24px; display: flex; align-items: center; gap: 16px"]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["aria-hidden","true"],["style","color: var(--on-surface-variant)"]],"kids":[{"t":"text","parts":[{"p":["n","icon"]}]}]},{"t":"el","tag":"span","props":[["class","body-large"],["style","flex-grow: 1"]],"kids":[{"t":"text","parts":[{"p":["n","label"]}]}]},{"t":"el","tag":"span","props":[["class","body-medium"],["style","color: var(--on-surface-variant)"]],"kids":[{"t":"text","parts":[{"p":["n","value"]}]}]}]}]},{"t":"el","tag":"div","props":[["style","padding: 8px 24px 0; display: flex; justify-content: flex-end"]],"kids":[{"t":"global","props":[["variant","text"],["size","s"],["icon","settings"],["onClick",{"p":["goNetSettings"]}]],"kids":["Network settings"],"name":"M3E.Button"}]}]}]},{"t":"if","value":{"p":["android"]},"kids":[{"t":"el","tag":"div","props":[["class","sys-status"],["aria-hidden","true"],["style","z-index: 11"]],"kids":[{"t":"el","tag":"span","props":[],"kids":["14:32"]},{"t":"el","tag":"span","props":[["style","flex-grow: 1"]],"kids":[]},{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["data-fill",""]],"kids":[{"t":"text","parts":[{"p":["sysBt"]}]}]},{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["data-fill",""]],"kids":["signal_cellular_alt"]},{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["data-fill",""]],"kids":["battery_full"]}]},{"t":"el","tag":"div","props":[["class","sys-nav"],["aria-hidden","true"],["style","z-index: 11"]],"kids":[{"t":"el","tag":"span","props":[],"kids":[]}]}]}]}], function (DCLogic, React) {
class Component extends DCLogic {
  // Emergency wipe (Ruslan, Dec 18): a long press on the title starts a 5 s countdown in a snackbar with Cancel.
  // The finger may lift; Cancel (or swiping the snackbar away, or Back) stops it.
  // Ruslan, Dec 18 ("Да, обе"): a strong haptic on each second, and the countdown stops when the screen turns off.
  constructor(p) {
    super(p); this.state = { t0: 0, done: false, snack: '' }; this.lpT = null; this.tick = null; this.snackT = null; this.sec = 0;
    this.onVis = () => { if (document.hidden && this.state.t0) this.cancel('Screen turned off. Nothing erased'); };
  }
  componentWillUnmount() { clearTimeout(this.lpT); clearInterval(this.tick); clearTimeout(this.snackT); this.unwatch(); }
  buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
  watch() { if (typeof document !== 'undefined') document.addEventListener('visibilitychange', this.onVis); }
  unwatch() { if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', this.onVis); }
  startCount() {
    clearInterval(this.tick); clearTimeout(this.snackT);
    this.setState({ t0: Date.now(), snack: '' });
    this.sec = 0; this.buzz(200); this.watch();
    this.tick = setInterval(() => {
      if (!this.state.t0) return;
      const el = Date.now() - this.state.t0;
      if (el >= 5000) { clearInterval(this.tick); this.unwatch(); this.buzz(500); this.setState({ t0: 0, done: true }); return; }
      const s2 = Math.floor(el / 1000);
      if (s2 !== this.sec) { this.sec = s2; this.buzz(s2 === 4 ? 350 : 200); }
      this.forceUpdate();
    }, 100);
  }
  pressDown() {
    if (this.state.done) { this.setState({ done: false }); return; }
    if (this.state.t0) return;
    clearTimeout(this.lpT);
    this.lpT = setTimeout(() => { this.lpT = null; this.startCount(); }, 500);
  }
  pressUp() { clearTimeout(this.lpT); this.lpT = null; }
  cancel(msg) {
    clearInterval(this.tick); this.unwatch();
    this.setState({ t0: 0, snack: msg || 'Nothing erased' });
    this.snackT = setTimeout(() => this.setState({ snack: '' }), 4000);
  }
  renderVals() {
    const theme = this.props.theme ?? 'light';
    const ios = (this.props.platform ?? 'android') === 'ios';
    const st = this.props.state ?? 'normal';
    const V = 'var(--on-surface-variant)';
    const insetTop = ios ? 47 : 24, insetB = ios ? 34 : 24;
    const sel = st === 'select';
    const scrolled = st === 'scrolled';
    const btOff = st === 'bt-off';
    const nobody = st === 'nobody';
    const netSheet = st === 'network';
    const srch = st === 'search';
    const go = (k) => () => { if (this.props.onNav) this.props.onNav(k); };
    const off = btOff || nobody;
    // Countdown: the static states show fixed points, the normal state reacts to a real long press on the title.
    const fixed = { 'wipe-count': 0.04, 'wipe-count-2': 0.6, 'wipe-done': 1 }[st];
    const live = this.state.t0 ? Math.min(1, (Date.now() - this.state.t0) / 5000) : 0;
    const p = fixed != null ? fixed : (this.state.done ? 1 : live);
    const wipeOn = fixed != null || this.state.done || !!this.state.t0;
    const count = p >= 1 ? '0' : String(Math.max(1, Math.ceil(5 - p * 5 - 0.0001)));
    const ST = { read: ['done_all', V, 'Read'], delivered: ['done_all', V, 'Delivered'], queued: ['outbox', V, 'Queued'], failed: ['error', 'var(--error)', 'Not sent'] };
    let n = 0;
    const row = (o) => {
      const s = o.st ? ST[o.st] : null;
      const unread = o.unread || 0;
      const picked = sel && !!o.sel;
      const reach = !!o.near && !off;
      return {
        i: String(n++), open: go(o.go || 'np'), selected: picked, notSelected: !picked, pressed: sel ? String(picked) : undefined,
        rowBg: picked ? 'var(--secondary-container)' : 'var(--surface)', minH: o.minH || '72px',
        name: o.name, initials: o.initials || '', iconOn: !!o.icon, avOn: o.seed !== undefined, tileOn: o.seed === undefined, seed: o.seed === 'gAv' ? (this.props.gAv ?? '') : (o.seed || ''), pkey: o.pkey || '', avIcon: o.icon || '', group: !!o.group, muted: !!o.muted, pin: !!o.pin, chev: !!o.chev,
        avBg: o.plainAv ? 'var(--surface-container-highest)' : 'var(--' + (o.idBg || ('id-' + o.id)) + '-container)', avFg: o.plainAv ? V : 'var(--on-' + (o.idBg || ('id-' + o.id)) + '-container)',
        reachable: reach, mine: !!s, stIcon: s ? s[0] : '', stColor: s ? s[1] : '',
        time: o.time || '', preview: o.preview, unread: unread ? String(unread) : '',
        badgeBg: o.muted ? 'var(--surface-container-highest)' : 'var(--tertiary)', badgeFg: o.muted ? V : 'var(--on-tertiary)',
        nameClass: unread ? 'emphasized-title-medium' : 'title-medium',
        prevClass: unread ? 'emphasized-body-medium' : 'body-medium',
        prevColor: o.st === 'failed' ? 'var(--error)' : (unread ? 'var(--on-surface)' : V),
        timeClass: unread ? 'emphasized-label-medium' : 'label-medium', timeColor: unread ? 'var(--on-surface)' : V,
        aria: o.name + (o.group ? ', group' : '') + (o.pin ? ', pinned' : '') + (o.muted ? ', muted' : '') + (reach ? ', nearby' : '') + '. ' + (s ? 'You: ' : '') + o.preview + (s ? ', ' + s[2] : '') + (o.time ? '. ' + o.time : '') + (unread ? '. ' + unread + ' unread' : '')
      };
    };
    const liveSub = btOff ? 'Turn on Bluetooth to join' : (nobody ? 'Nobody in this area right now' : '12 in this area · Nino: Water closes at 20:00');
    const AIM = ios ? 'Apple Intelligence' : 'Gemini Nano';
    const all = [
      { go: 'live', name: 'Live area', icon: 'public', idBg: 'secondary', time: off ? '' : '14:32', preview: liveSub, unread: off ? 0 : 3, muted: true },
      { go: 'chat:Mariam Beridze', name: 'Mariam Beridze', initials: 'M', id: 0, seed: '100500', pkey: 'PEER-0', near: true, pin: true, time: '14:30', st: off ? 'queued' : 'read', preview: 'See you at the north gate at 18:00' },
      { go: 'chat:Saved messages', name: 'Saved messages', icon: 'bookmark', idBg: 'primary', pin: true, time: '14:21', preview: 'Route: north path, the bridge is closed' },
      { go: 'chat:Sam K.', name: 'Sam K.', initials: 'S', id: 5, seed: '002f0d', pkey: 'PEER-5', near: true, sel: true, time: '14:10', preview: 'Battery at 40%. I stay near the tent.', unread: 2 },
      { go: 'group:Camp B', name: 'Camp B', initials: 'CB', id: 6, seed: 'gAv', pkey: 'C4B07E19A2D35F0B', group: true, near: true, sel: true, time: '13:58', preview: 'Ana: Water point moved to the east side', unread: 5 },
      { go: 'chat:Assistant', name: 'Assistant', icon: 'neurology', idBg: 'tertiary', time: '13:20', preview: AIM + ': Keep it closed if you can. Clean around it…' },
      { go: 'chat:Levan', name: 'Levan', initials: 'L', id: 2, seed: '004a0a', pkey: 'PEER-2', time: '12:40', st: 'failed', preview: 'Did you get the map photo?' },
      { go: 'chat:Nino', name: 'Nino', initials: 'N', id: 3, seed: '200003', pkey: 'PEER-3', near: true, time: '11:02', preview: 'Thanks, got it' },
      { go: 'group:Hike crew', name: 'Hike crew', initials: 'HC', id: 1, seed: '002e16', pkey: 'GROUP-HC', group: true, muted: true, near: true, time: 'Mon', preview: 'Salome: I will bring the stove', unread: 1 },
      { go: 'np', name: 'Archived', icon: 'archive', plainAv: true, preview: 'Market square, Dato', chev: true, minH: '64px' }
    ];
    // Search: the query "sa" matches names and message text, as in the prototype Home.
    const rows = (srch ? all.filter((o) => o.go.indexOf(':') > 0 && (o.name + ' ' + o.preview).toLowerCase().indexOf('sa') >= 0) : all).map(row);
    // The status control is an action in the top app bar (Ruslan, Dec 18): the prototype's glass chip, moved to the right.
    const net = btOff
      ? { icon: 'bluetooth_disabled', iconColor: 'var(--error)', text: 'Bluetooth off', textColor: 'var(--error)', aria: 'Bluetooth is off. Open network details' }
      : (nobody
        ? { icon: 'radar', iconColor: V, text: 'No one nearby', textColor: 'var(--on-surface)', aria: 'Bluetooth on, nobody nearby. Open network details' }
        : { icon: 'radar', iconColor: 'var(--primary)', text: '3 nearby', textColor: 'var(--on-surface)', aria: 'Bluetooth on, 3 people nearby. Open network details' });
    const kbH = ios ? 336 : 300;
    const navH = scrolled ? insetB : insetB + 8 + 64;
    const snack = st === 'wipe-cancelled' ? 'Nothing erased' : st === 'wipe-screen-off' ? 'Screen turned off. Nothing erased' : (wipeOn ? '' : this.state.snack);
    const k = (e) => e.key === ' ' || e.key === 'Enter';
    return {
      theme, platform: ios ? 'ios' : 'android', android: !ios, insetTop: insetTop + 'px', sysBt: btOff ? 'bluetooth_disabled' : 'bluetooth',
      header: !sel, select: sel, barBg: scrolled ? 'var(--surface-container)' : 'transparent',
      hzTopH: (insetTop + 64 + 24) + 'px', listY: scrolled ? '-140px' : '0px',
      net, btOff, rows,
      fillW: wipeOn ? Math.round(p * 100) + '%' : '0%',
      wipeOn, count, buzzCls: p < 1 ? 'c2-buzz' : '', leftPct: Math.round((1 - p) * 100) + '%', canCancel: p < 1,
      wipeTitle: p >= 1 ? 'Erasing everything' : 'Erasing all data in ' + count + ' s',
      wipeBody: p >= 1 ? 'Prototype only: nothing is erased. Tap the title to start over.' : 'Chats, keys and contacts on this phone. Screen off stops it',
      cancelWipe: () => { if (this.props.onNav) this.props.onNav('local'); this.cancel(); },
      holdDown: (e) => { if (e.button > 0) return; this.pressDown(); },
      holdUp: () => this.pressUp(),
      holdKey: (e) => { if (!k(e) || e.repeat) return; e.preventDefault(); this.pressDown(); },
      holdKeyUp: (e) => { if (k(e)) this.pressUp(); },
      noMenu: (e) => e.preventDefault(),
      snack, snackBottom: (navH + 16) + 'px',
      showFab: !sel && !wipeOn && !srch, fabBottom: (navH + 16 + (snack ? 64 : 0)) + 'px',
      fabItems: [{ icon: 'chat', label: 'New chat', onSelect: go('fab:new-chat') }, { icon: 'group', label: 'New group', onSelect: go('fab:new-group') }, { icon: 'qr_code_scanner', label: 'Scan QR code', onSelect: go('fab:scan') }],
      hzBotH: (scrolled ? insetB + 16 : (srch ? kbH + 8 + 64 + 24 : insetB + 8 + 64 + 40)) + 'px',
      barBottom: (srch ? kbH + 8 : insetB + 8) + 'px', barY: scrolled ? 'calc(100% + 48px)' : '0px', barHidden: String(scrolled),
      failedN: 1, barSearch: srch ? 'open' : 'button', barQ: srch ? 'sa' : '', kbOn: srch, kbH: kbH + 'px',
      onSearch: (e) => { if (e === 'open') go('search')(); if (e === 'close') go('search-close')(); },
      onTabSel: (v) => { if (this.props.onNav) this.props.onNav('tab:' + v); },
      goNet: go('network'), closeNet: go('close-net'), goNetSettings: go('network-settings'), netSheet, sheetPad: ios ? '50px' : '48px',
      netRows: [
        { icon: 'radar', label: 'Nearby (1 hop)', value: off ? '0 peers' : '3 peers' },
        { icon: 'route', label: 'Via hops (up to 7)', value: off ? '0 peers' : '7 peers' },
        { icon: 'public', label: 'In this Live area', value: off ? '0 peers' : '12 peers' },
        { icon: 'bluetooth', label: 'Bluetooth mesh', value: btOff ? 'Off' : 'On' },
        { icon: 'wifi_tethering', label: 'Fast transfer', value: 'On' },
        { icon: 'battery_saver', label: 'Battery mode', value: 'Balanced' }
      ]
    };
  }
}
return Component;
});
