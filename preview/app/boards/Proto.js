DC.board("Proto", [{"t":"el","tag":"div","props":[["data-theme","light"],["style","width: 960px; height: 2320px; box-sizing: border-box; padding: 64px; display: flex; gap: 48px; background: var(--surface-container); color: var(--on-surface); font-family: var(--font-plain)"]],"kids":[{"t":"el","tag":"div","props":[["onClick",{"p":["phoneClick"]}],["data-pal",{"p":["lk","palAttr"]}],["data-black",{"p":["lk","black"]}],["data-msg",{"p":["lk","msg"]}],["data-wall",{"p":["lk","wall"]}],["style","width: 392px; height: 846px; flex: none; box-sizing: border-box; border: 1px solid var(--outline-variant); overflow: hidden; position: relative"]],"kids":[{"t":"if","value":{"p":["s","onb"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","onb"]}]}],["style",{"s":["z-index: ",{"p":["Z","onb"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","onb"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["step",{"p":["onbStep"]}],["myAv",{"p":["myAv"]}],["onNav",{"p":["nav"]}]],"kids":[],"name":"Onboarding"}]}]}]},{"t":"if","value":{"p":["s","home"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","home"]}]}],["style",{"s":["z-index: ",{"p":["Z","home"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","home"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["state",{"p":["homeState"]}],["gAv",{"p":["gAv"]}],["onNav",{"p":["nav"]}]],"kids":[],"name":"Chats2"}]}]}]},{"t":"if","value":{"p":["s","chat"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","chat"]}]}],["style",{"s":["z-index: ",{"p":["Z","chat"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","chat"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["state",{"p":["chatState"]}],["heroHidden",{"p":["heroOff"]}],["onNav",{"p":["nav"]}]],"kids":[],"name":"Chat"}]}]}]},{"t":"if","value":{"p":["s","group"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","group"]}]}],["style",{"s":["z-index: ",{"p":["Z","group"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","group"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["state",{"p":["groupState"]}],["gAv",{"p":["gAv"]}],["myAv",{"p":["myAv"]}],["heroHidden",{"p":["heroOff"]}],["onNav",{"p":["nav"]}]],"kids":[],"name":"Group"}]}]}]},{"t":"if","value":{"p":["s","members"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","members"]}]}],["style",{"s":["z-index: ",{"p":["Z","members"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","members"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["state","members"],["gAv",{"p":["gAv"]}],["myAv",{"p":["myAv"]}],["heroHidden",{"p":["heroOff"]}],["onNav",{"p":["nav"]}]],"kids":[],"name":"Group"}]}]}]},{"t":"if","value":{"p":["s","live"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","live"]}]}],["style",{"s":["z-index: ",{"p":["Z","live"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","live"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["state",{"p":["liveState"]}],["onNav",{"p":["nav"]}]],"kids":[],"name":"Live2"}]}]}]},{"t":"if","value":{"p":["s","profile"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","profile"]}]}],["style",{"s":["z-index: ",{"p":["Z","profile"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","profile"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["state",{"p":["profileState"]}],["heroHidden",{"p":["heroOff"]}],["onNav",{"p":["nav"]}]],"kids":[],"name":"Profile"}]}]}]},{"t":"if","value":{"p":["s","outbox"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","outbox"]}]}],["style",{"s":["z-index: ",{"p":["Z","outbox"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","outbox"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["state",{"p":["outboxState"]}],["onNav",{"p":["nav"]}]],"kids":[],"name":"Outbox"}]}]}]},{"t":"if","value":{"p":["s","people"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","people"]}]}],["style",{"s":["z-index: ",{"p":["Z","people"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","people"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["state",{"p":["peopleState"]}],["onNav",{"p":["nav"]}]],"kids":[],"name":"People"}]}]}]},{"t":"if","value":{"p":["s","pmodal"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","pmodal"]}]}],["style",{"s":["z-index: ",{"p":["Z","pmodal"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","pmodal"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["state",{"p":["pmodalState"]}],["onNav",{"p":["nav"]}]],"kids":[],"name":"People"}]}]}]},{"t":"if","value":{"p":["s","settings"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","settings"]}]}],["style",{"s":["z-index: ",{"p":["Z","settings"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","settings"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["state","main"],["myAv",{"p":["myAv"]}],["onNav",{"p":["nav"]}]],"kids":[],"name":"Settings"}]}]}]},{"t":"if","value":{"p":["s","ssub"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","ssub"]}]}],["style",{"s":["z-index: ",{"p":["Z","ssub"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","ssub"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["state",{"p":["ssubState"]}],["myAv",{"p":["myAv"]}],["onNav",{"p":["nav"]}]],"kids":[],"name":"Settings"}]}]}]},{"t":"if","value":{"p":["s","look"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","look"]}]}],["style",{"s":["z-index: ",{"p":["Z","look"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","look"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["state",{"p":["lookState"]}],["mode",{"p":["lk","mode"]}],["pal",{"p":["lk","pal"]}],["dyn",{"p":["lk","dyn"]}],["black",{"p":["lk","black"]}],["msg",{"p":["lk","msg"]}],["wall",{"p":["lk","wall"]}],["onNav",{"p":["nav"]}]],"kids":[],"name":"Appearance"}]}]}]},{"t":"if","value":{"p":["s","avpick"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","avpick"]}]}],["style",{"s":["z-index: ",{"p":["Z","avpick"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","avpick"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["who",{"p":["avWho"]}],["seed",{"p":["avSeed"]}],["pkey",{"p":["avKey"]}],["nick",{"p":["avNick"]}],["onNav",{"p":["nav"]}]],"kids":[],"name":"AvatarPicker"}]}]}]},{"t":"if","value":{"p":["s","wipe"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","wipe"]}]}],["style",{"s":["z-index: ",{"p":["Z","wipe"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","wipe"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["state","idle"],["onNav",{"p":["nav"]}]],"kids":[],"name":"Wipe"}]}]}]},{"t":"if","value":{"p":["s","aichat"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","aichat"]}]}],["style",{"s":["z-index: ",{"p":["Z","aichat"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","aichat"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["state",{"p":["aiState"]}],["onNav",{"p":["nav"]}]],"kids":[],"name":"AiChat"}]}]}]},{"t":"if","value":{"p":["s","radio"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","radio"]}]}],["style",{"s":["z-index: ",{"p":["Z","radio"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","radio"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["state",{"p":["radioState"]}],["onNav",{"p":["nav"]}]],"kids":[],"name":"Radio"}]}]}]},{"t":"if","value":{"p":["s","pairing"]},"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["L","pairing"]}]}],["style",{"s":["z-index: ",{"p":["Z","pairing"]}]}]],"kids":[{"t":"el","tag":"div","props":[["class",{"s":["tl ",{"p":["F","pairing"]}]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["state",{"p":["pairState"]}],["platform","android"],["onNav",{"p":["nav"]}]],"kids":[],"name":"Pairing"}]}]}]},{"t":"if","value":{"p":["tr","on"]},"kids":[{"t":"el","tag":"div","props":[["data-theme",{"p":["theme"]}],["class","hero hero-av display-small"],["style",{"s":["animation-name: ",{"p":["tr","av"]},"; animation-direction: ",{"p":["tr","dir"]},"; background: ",{"p":["tr","bg"]},"; color: ",{"p":["tr","fg"]}]}],["aria-hidden","true"]],"kids":[{"t":"text","parts":[{"p":["tr","initial"]}]},{"t":"if","value":{"p":["tr","g"]},"kids":[{"t":"board","props":[["seed",{"p":["gAv"]}],["pkey","C4B07E19A2D35F0B"],["group",{"p":["tr","g"]}],["letter","Camp B"],["size","96"],["theme",{"p":["theme"]}],["label",""]],"kids":[],"name":"Av"}]}]},{"t":"el","tag":"div","props":[["data-theme",{"p":["theme"]}],["class","hero headline-small"],["style",{"s":["animation-name: ",{"p":["tr","nm"]},"; animation-direction: ",{"p":["tr","dir"]},"; color: var(--on-surface); white-space: nowrap"]}],["aria-hidden","true"]],"kids":[{"t":"text","parts":[{"p":["tr","name"]}]}]}]},{"t":"if","value":{"p":["sysOn"]},"kids":[{"t":"el","tag":"div","props":[["data-theme",{"p":["theme"]}],["style","position: absolute; inset: 0; z-index: 20"]],"kids":[{"t":"el","tag":"div","props":[["class","anim-scrim"],["style","position: absolute; inset: 0; background: var(--scrim); opacity: 0.32"]],"kids":[]},{"t":"el","tag":"div","props":[["class","anim-sheet"],["style","position: absolute; left: 0; right: 0; bottom: 0; height: 520px; box-sizing: border-box; padding: 24px; border-radius: 28px 28px 0 0; border: 2px dashed var(--outline); background: var(--surface-container-high); color: var(--on-surface); display: flex; flex-direction: column; gap: 8px"]],"kids":[{"t":"el","tag":"span","props":[["class","label-large"],["style","color: var(--on-surface-variant)"]],"kids":["Drawn by the OS. Placeholder."]},{"t":"el","tag":"span","props":[["class","title-large"]],"kids":[{"t":"text","parts":[{"p":["sysText"]}]}]},{"t":"el","tag":"span","props":[["style","flex-grow: 1"]],"kids":[]},{"t":"global","props":[["variant","tonal"],["size","m"],["data-proto-local",""],["onClick",{"p":["closeSys"]}]],"kids":["Close placeholder"],"name":"M3E.Button","style":"align-self: stretch"}]}]}]},{"t":"if","value":{"p":["snackOn"]},"kids":[{"t":"el","tag":"div","props":[["data-theme",{"p":["theme"]}],["role","status"],["class","anim-fade"],["style","position: absolute; left: 16px; right: 16px; bottom: 104px; z-index: 30; min-height: 48px; box-sizing: border-box; padding: 14px 16px; border-radius: var(--corner-extra-small); background: var(--inverse-surface); color: var(--inverse-on-surface); box-shadow: var(--elevation-level3)"]],"kids":[{"t":"el","tag":"span","props":[["class","body-medium"]],"kids":[{"t":"text","parts":[{"p":["snackText"]}]}]}]}]}]},{"t":"el","tag":"div","props":[["style","flex-grow: 1; display: flex; flex-direction: column; gap: 12px"]],"kids":[{"t":"el","tag":"h1","props":[["class","headline-small"],["style","margin: 0"]],"kids":["Clickable prototype"]},{"t":"el","tag":"p","props":[["class","body-medium"],["style","margin: 0; color: var(--on-surface-variant)"]],"kids":["Press Play and tap inside the phone. Every control reacts: targets that are not designed show \"Not in prototype\". Long press a chat message for its actions. The buttons below jump to each flow."]},{"t":"el","tag":"span","props":[["class","label-large"],["role","status"],["style","color: var(--on-surface-variant)"]],"kids":[{"t":"text","parts":["Now: ",{"p":["screenLabel"]}," · ",{"p":["areaLabel"]}]}]},{"t":"el","tag":"h2","props":[["class","title-medium"],["style","margin: 8px 0 0"]],"kids":["Flows"]},{"t":"for","list":{"p":["flows"]},"as":"f","kids":[{"t":"el","tag":"button","props":[["type","button"],["class","pr-ctl"],["onClick",{"p":["f","go"]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["aria-hidden","true"],["style","color: var(--on-surface-variant)"]],"kids":[{"t":"text","parts":[{"p":["f","icon"]}]}]},{"t":"el","tag":"span","props":[["style","display: flex; flex-direction: column"]],"kids":[{"t":"el","tag":"span","props":[["class","title-small"]],"kids":[{"t":"text","parts":[{"p":["f","title"]}]}]},{"t":"el","tag":"span","props":[["class","body-small"],["style","color: var(--on-surface-variant)"]],"kids":[{"t":"text","parts":[{"p":["f","hint"]}]}]}]}]}]},{"t":"el","tag":"h2","props":[["class","title-medium"],["style","margin: 8px 0 0"]],"kids":["Simulate"]},{"t":"if","value":{"p":["onScan"]},"kids":[{"t":"el","tag":"button","props":[["type","button"],["class","pr-ctl"],["onClick",{"p":["scanOk"]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["aria-hidden","true"],["style","color: var(--on-surface-variant)"]],"kids":["qr_code_scanner"]},{"t":"el","tag":"span","props":[["class","title-small"]],"kids":["Scan succeeds (code matches)"]}]},{"t":"el","tag":"button","props":[["type","button"],["class","pr-ctl"],["onClick",{"p":["scanBad"]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["aria-hidden","true"],["style","color: var(--on-surface-variant)"]],"kids":["error"]},{"t":"el","tag":"span","props":[["class","title-small"]],"kids":["Scan fails (codes do not match)"]}]}]},{"t":"if","value":{"p":["onWait"]},"kids":[{"t":"el","tag":"button","props":[["type","button"],["class","pr-ctl"],["onClick",{"p":["samYes"]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["aria-hidden","true"],["style","color: var(--on-surface-variant)"]],"kids":["check_circle"]},{"t":"el","tag":"span","props":[["class","title-small"]],"kids":["Sam taps Codes match"]}]},{"t":"el","tag":"button","props":[["type","button"],["class","pr-ctl"],["onClick",{"p":["samNo"]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["aria-hidden","true"],["style","color: var(--on-surface-variant)"]],"kids":["cancel"]},{"t":"el","tag":"span","props":[["class","title-small"]],"kids":["Sam taps Codes are different"]}]}]},{"t":"if","value":{"p":["onMyCode"]},"kids":[{"t":"el","tag":"button","props":[["type","button"],["class","pr-ctl"],["onClick",{"p":["samScans"]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["aria-hidden","true"],["style","color: var(--on-surface-variant)"]],"kids":["qr_code_scanner"]},{"t":"el","tag":"span","props":[["class","title-small"]],"kids":["Sam scans your code"]}]}]},{"t":"el","tag":"button","props":[["type","button"],["class","pr-ctl"],["onClick",{"p":["toggleArea"]}],["aria-pressed",{"p":["areaPressed"]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["aria-hidden","true"],["style","color: var(--on-surface-variant)"]],"kids":[{"t":"text","parts":[{"p":["areaIcon"]}]}]},{"t":"el","tag":"span","props":[["class","title-small"]],"kids":[{"t":"text","parts":[{"p":["areaAction"]}]}]}]},{"t":"el","tag":"button","props":[["type","button"],["class","pr-ctl"],["onClick",{"p":["toggleTheme"]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["aria-hidden","true"],["style","color: var(--on-surface-variant)"]],"kids":["dark_mode"]},{"t":"el","tag":"span","props":[["class","title-small"]],"kids":[{"t":"text","parts":["Switch to ",{"p":["otherTheme"]}," theme"]}]}]}]}]}], function (DCLogic, React) {
class Component extends DCLogic {
  componentWillUnmount() { clearTimeout(this.trT); clearTimeout(this.snT); clearTimeout(this.pT); }
  renderVals() {
    const st = this.state || {};
    const screen = st.screen || 'onb:welcome';
    const away = !!st.away;
    const theme = st.theme || 'light';
    const rm = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const layerOf = (k) => k.indexOf('onb:') === 0 ? 'onb' : k.indexOf('profile:') === 0 ? 'profile' : k.indexOf('settings:') === 0 ? 'ssub' : k === 'group-members' ? 'members' : (k === 'newchat' || k === 'newgroup') ? 'pmodal' : k;
    const go = (to, kind, extra) => {
      this.navT = Date.now();
      clearTimeout(this.trT);
      const same = layerOf(to) === layerOf(screen);
      const k = same ? '' : (kind || '');
      this.setState(Object.assign({ screen: to, from: screen, tr: k, chatOv: '', homeOv: '', groupOv: '', aiOv: '', lookOv: '' }, extra || {}));
      if (k) this.trT = setTimeout(() => this.setState({ tr: '' }), rm ? 160 : 720);
    };
    const snack = (t) => { this.navT = Date.now(); clearTimeout(this.snT); this.setState({ snack: t }); this.snT = setTimeout(() => this.setState({ snack: '' }), 2200); };
    const lk = Object.assign({ mode: 'system', pal: 'bitmessages', dyn: 'off', black: 'off', msg: 'm', wall: 'plain' }, st.look || {});
    const tab = { chats: 'home', people: 'people', outbox: 'outbox', settings: 'settings' };
    const nav = (k) => {
      this.navT = Date.now();
      if (k === 'local') return;
      if (k === 'np') return snack('Not in prototype');
      if (k.indexOf('look:') === 0) { // Appearance changes restyle the whole prototype
        const [, key, v] = k.split(':'); const nl = Object.assign({}, lk); nl[key] = v; const x = { look: nl };
        if (key === 'mode' && v !== 'system') x.theme = v;
        return this.setState(x);
      }
      if (k.indexOf('hint:') === 0) return snack(k.slice(5));
      if (k.indexOf('sys:') === 0) return this.setState({ sys: k.slice(4) });
      if (k.indexOf('tab:') === 0) return go(tab[k.slice(4)] || 'home', '', { ret: '' }); // tabs switch instantly, as in the code
      if (k === 'search') { if (screen === 'home') return this.setState({ homeOv: 'search' }); if (screen === 'people') return this.setState({ homeOv: 'people-search' }); return; }
      if (k === 'search-close') return this.setState({ homeOv: '' });
      if (k === 'fab:new-chat') return go('newchat', 'x-fwd');
      if (k === 'fab:new-group') return go('newgroup', 'x-fwd');
      if (k === 'fab:scan' || k === 'scan-qr') return go('profile:scan-any', 'x-fwd', { ret: screen.indexOf('profile:') === 0 ? (st.ret || 'home') : screen, scanCtx: 'any' });
      if (k === 'my-qr') return go('profile:my-code', 'x-fwd', { ret: screen, scanCtx: 'any' });
      if (k === 'avatar') return go('avpick', 'x-fwd', { ret: screen, avWho: 'me' });
      if (k === 'group-avatar') return go('avpick', 'x-fwd', { ret: screen, avWho: 'group' });
      if (k === 'av-shuffle') { const r = (n) => Math.floor(Math.random() * n), h = (n) => n.toString(16).padStart(2, '0'); return this.setState({ myAv: '00' + h(r(80)) + h(r(28)) }); }
      if (k === 'gav-close') return go(st.ret || 'group', 'x-back', { ret: '' });
      if (k.indexOf('gav-save:') === 0) { go(st.ret || 'group', 'x-back', { ret: '', gAv: k.slice(9) }); return snack('Group avatar saved. Members see it with the next group update'); }
      if (k === 'av-close') return go(st.ret || 'settings', 'x-back', { ret: '' });
      if (k.indexOf('av-save:') === 0) { go(st.ret || 'settings', 'x-back', { ret: '', myAv: k.slice(8) }); return snack('Avatar saved. People nearby see it after your next announce'); }
      if (k.indexOf('seg:') === 0) return go(k === 'seg:mine' ? 'profile:my-code' : (st.scanCtx === 'sam' ? 'profile:scan' : 'profile:scan-any'));
      const back = (to) => go(to, 'x-back');
      const fwd = (to, x) => go(to, 'x-fwd', x);
      switch (screen) {
        case 'onb:welcome': if (k === 'primary') return go('onb:how'); break;
        case 'onb:how': if (k === 'primary') return go('onb:permissions'); if (k === 'back') return go('onb:welcome'); break;
        case 'onb:permissions': if (k === 'primary') return go(st.noBuiltin ? 'onb:assistant-download' : 'onb:assistant'); if (k === 'back') return go('onb:how'); break;
        case 'onb:assistant': case 'onb:assistant-download':
          if (k === 'primary' || k === 'secondary') { if (k === 'primary') snack(screen === 'onb:assistant' ? 'Assistant turned on' : 'Download starts on Wi-Fi'); return go('onb:identity'); }
          if (k === 'back') return go('onb:permissions'); break;
        case 'onb:identity': if (k === 'primary') return go('home', 'fade'); if (k === 'secondary') return go('onb:qr'); if (k === 'back') return go(st.noBuiltin ? 'onb:assistant-download' : 'onb:assistant'); break;
        case 'onb:qr': if (k === 'primary') return go('home', 'fade'); if (k === 'back') return go('onb:identity'); break;
        case 'home':
          if (k === 'network') return this.setState({ homeOv: 'network' });
          if (k === 'close-net') return this.setState({ homeOv: '' });
          if (k === 'network-settings') return go('settings:network', 'x-fwd');
          if (k === 'chat:Saved messages') return fwd('chat', { chatOv: 'saved-v2' });
          if (k === 'chat:Assistant') return fwd('aichat');
          if (k.indexOf('chat:') === 0) return fwd('chat');
          if (k.indexOf('group:') === 0) return fwd('group');
          if (k === 'live') return fwd('live');
          break;
        case 'chat':
          if (k === 'back') return back('home');
          if (k === 'radio') return fwd('radio');
          if (k === 'profile' && (st.chatOv === 'ai' || st.chatOv === 'saved' || st.chatOv === 'saved-v2')) return snack(st.chatOv === 'ai' ? 'The assistant has no profile. Settings > AI assistant' : 'Saved messages has no profile');
          if (k === 'profile') return go('profile:verified', 'c2p');
          break;
        case 'group': if (k === 'back') return back('home'); if (k === 'members') return go('group-members', 'g2m'); break;
        case 'group-members': if (k === 'back') return go('group', 'm2g'); break;
        case 'live': if (k === 'back') return back('home'); break;
        case 'radio': if (k === 'back') return back('chat'); break;
        case 'aichat': if (k === 'back') return back('home'); if (k === 'settings:ai') return fwd('settings:ai', { ret: 'aichat' }); break;
        case 'newchat': case 'newgroup':
          if (k === 'back') return back('home');
          if (k === 'person-chat') return fwd('chat');
          if (k === 'fab:new-group') return fwd('newgroup');
          break;
        case 'people': if (k === 'person') return fwd('profile:favorite', { ret: 'people' }); break;
        case 'settings': if (k === 'appearance') return fwd('look'); if (k.indexOf('sub:') === 0) return fwd('settings:' + k.slice(4)); if (k === 'wipe') return fwd('wipe'); break;
        case 'look': if (k === 'back') return back('settings'); break;
        case 'wipe': if (k === 'back') return back('settings'); if (k === 'wiped') return go('onb:welcome', 'fade', { away: false }); break;
        case 'pairing':
          if (k === 'dismiss') return go('profile:favorite');
          if (k === 'confirm' && (st.pairState || 'ask') === 'ask') { this.setState({ pairState: 'waiting' }); clearTimeout(this.pT); this.pT = setTimeout(() => this.setState({ pairState: 'success' }), 1500); return; }
          if (k === 'confirm' && st.pairState === 'success') return go('profile:favorite-paired');
          break;
        default: break;
      }
      if (screen.indexOf('settings:') === 0) {
        if (k.indexOf('sub:') === 0) return fwd('settings:' + k.slice(4));
        if (k === 'back' && screen === 'settings:ai' && st.ret === 'aichat') return go('aichat', 'x-back', { ret: '' });
        if (k === 'back') { const sp = screen.slice(9); return back(sp === 'aimodel' || sp === 'airead' ? 'settings:ai' : sp === 'mesh' ? 'settings:network' : 'settings'); }
        if (k === 'wipe') return fwd('wipe'); if (k === 'person') return fwd('profile:verified', { ret: screen }); }
      if (screen.indexOf('profile:') === 0) {
        const p = screen.slice(8);
        const ret = st.ret || 'home';
        if (p === 'verified') { if (k === 'back') return st.from === 'chat' || ret === 'home' ? go('chat', 'p2c') : back(ret); if (k === 'message') return go('chat', 'p2c'); }
        if (p === 'favorite' || p === 'favorite-paired') {
          if (k === 'back') return back(ret); if (k === 'verify') return go('profile:scan', '', { scanCtx: 'sam' });
          if (k === 'message') return fwd('chat'); if (k === 'block') return go('profile:blocked');
          if (k === 'fast') return go('pairing', '', { pairState: 'ask' });
        }
        if (p === 'blocked') { if (k === 'unblock') return go('profile:favorite'); if (k === 'back') return back(ret); }
        if (p === 'scan') { if (k === 'back') return go('profile:favorite'); if (k === 'compare') return go('profile:compare'); }
        if (p === 'scan-any' || p === 'my-code') { if (k === 'back') return back(ret === 'people' || ret === 'settings' ? ret : 'home'); }
        if (p === 'compare') { if (k === 'back') return go('profile:scan'); if (k === 'primary') return go('profile:success-compare'); if (k === 'secondary') return go('profile:mismatch'); }
        if (p === 'scan-waiting') { if (k === 'secondary' || k === 'back') return go('profile:favorite'); }
        if (p === 'scan-different') { if (k === 'primary') return go('profile:scan'); if (k === 'secondary' || k === 'back') return go('profile:favorite'); if (k === 'block') return go('profile:blocked'); }
        if (p === 'scanned-confirm-me') { if (k === 'primary') return go('profile:success-scan'); if (k === 'secondary') return go('profile:scanned-different-me'); }
        if (p === 'scanned-different-me') { if (k === 'primary') return go('profile:my-code'); if (k === 'secondary' || k === 'back') return back(st.ret || 'home'); if (k === 'block') return go('profile:blocked'); }
        if (p === 'success-scan' || p === 'success-compare') { if (k === 'primary') return go('profile:verified'); if (k === 'secondary') return fwd('chat'); }
        if (p === 'mismatch') { if (k === 'primary') return go('profile:scan'); if (k === 'secondary' || k === 'back') return go('profile:favorite'); if (k === 'block') return go('profile:blocked'); }
      }
      snack('Not in prototype');
    };
    const trOn = !!st.tr;
    const kind = st.tr || '';
    const ids = ['onb', 'home', 'chat', 'group', 'members', 'live', 'profile', 'outbox', 'people', 'pmodal', 'settings', 'ssub', 'wipe', 'pairing', 'radio', 'aichat', 'look', 'avpick'];
    const cur = layerOf(screen), prev = trOn ? layerOf(st.from || '') : '';
    const s = {}, L = {}, F = {}, Z = {};
    const isHero = ['c2p', 'p2c', 'g2m', 'm2g'].includes(kind);
    ids.forEach((id) => {
      const isTo = id === cur, isFrom = trOn && id === prev;
      s[id] = isTo || isFrom;
      Z[id] = isTo ? 2 : 1;
      L[id] = ''; F[id] = '';
      if (!trOn || rm && false) return;
      if (kind === 'x-fwd') { L[id] = isTo ? 'ax-in-f' : isFrom ? 'ax-out-f' : ''; F[id] = isTo ? 'fi' : isFrom ? 'fo' : ''; }
      else if (kind === 'x-back') { L[id] = isTo ? 'ax-in-b' : isFrom ? 'ax-out-b' : ''; F[id] = isTo ? 'fi' : isFrom ? 'fo' : ''; }
      else if (kind === 'fade') { L[id] = isTo ? 'ft-in' : ''; F[id] = isTo ? 'fi' : isFrom ? 'fo' : ''; }
      else if (isHero) { F[id] = isTo ? 'fi' : isFrom ? 'fo' : ''; }
    });
    const isG = kind === 'g2m' || kind === 'm2g';
    const tr = { on: trOn && isHero && !rm, dir: (kind === 'p2c' || kind === 'm2g') ? 'reverse' : 'normal', av: isG ? 'hero-av-g' : 'hero-av-p', nm: isG ? 'hero-nm-g' : 'hero-nm-p',
      g: isG, initial: isG ? '' : 'S', name: isG ? 'Camp B' : 'Sam K.', bg: isG ? 'transparent' : 'var(--id-5-container)', fg: isG ? 'var(--on-id-6-container)' : 'var(--on-id-5-container)' };
    const phoneClick = (e) => {
      const t = e && e.target;
      if (!t || !t.closest) return;
      const el = t.closest('button, a, [role="button"], [role="menuitem"], [role="tab"]');
      if (!el || el.closest('[data-proto-local]')) return;
      if (el.hasAttribute('aria-pressed') || el.hasAttribute('aria-checked') || el.hasAttribute('aria-expanded') || el.getAttribute('role') === 'switch') return;
      const t0 = Date.now();
      setTimeout(() => { if (!this.navT || this.navT < t0 - 5) snack('Not in prototype'); }, 0);
    };
    const labels = { aichat: 'Assistant chat', radio: 'Live talk with Sam', home: 'Chats (pass 13)', chat: 'Chat', group: 'Camp B', 'group-members': 'Camp B members', live: 'Live area (pass 13)', outbox: 'Outbox', people: 'People', newchat: 'New chat', newgroup: 'New group', settings: 'Settings', wipe: 'Emergency wipe', pairing: 'Pairing', look: 'Appearance', avpick: 'Choose an avatar (pass 14)' };
    const lbl = labels[screen] || (screen.indexOf('onb:') === 0 ? 'Onboarding: ' + screen.slice(4) : screen.indexOf('profile:') === 0 ? 'Profile: ' + screen.slice(8) : screen.indexOf('settings:') === 0 ? 'Settings: ' + screen.slice(9) : screen);
    return {
      theme, s, L, F, Z, tr, nav, phoneClick, myAv: st.myAv || '', gAv: st.gAv || '',
      avWho: st.avWho || 'me', avSeed: st.avWho === 'group' ? (st.gAv || '') : (st.myAv || ''), avKey: st.avWho === 'group' ? 'C4B07E19A2D35F0B' : '3F2A9C1E77B0D45A0E8C21F7B9A36D0C', avNick: st.avWho === 'group' ? 'Camp B' : 'Ruslan',
      lk: Object.assign({}, lk, { palAttr: lk.dyn === 'on' ? 'wall' : lk.pal }), lookState: st.lookOv || 'look',
      heroOff: trOn && isHero && !rm,
      onbStep: screen.indexOf('onb:') === 0 ? screen.slice(4) : 'welcome',
      homeState: st.homeOv && st.homeOv !== 'people-search' && screen === 'home' ? st.homeOv : (away ? 'nobody' : 'normal'),
      chatState: st.chatOv || (away ? 'out-of-range' : 'normal'),
      groupState: st.groupOv || (away ? 'out-of-range' : 'normal'),
      radioState: away ? 'away' : (st.radioOv || 'ready'),
      aiState: st.aiOv || 'chat',
      liveState: away ? 'left' : 'normal',
      outboxState: away ? 'no-peers' : 'normal',
      peopleState: st.homeOv === 'people-search' && screen === 'people' ? 'people-search' : (away ? 'people-no-peers' : 'people'),
      pmodalState: screen === 'newgroup' || (trOn && st.from === 'newgroup' && screen !== 'newchat') ? 'new-group' : 'new-chat',
      ssubState: screen.indexOf('settings:') === 0 ? screen.slice(9) : (st.from && st.from.indexOf('settings:') === 0 ? st.from.slice(9) : 'network'),
      profileState: screen.indexOf('profile:') === 0 ? screen.slice(8) : (st.from && st.from.indexOf('profile:') === 0 ? st.from.slice(8) : 'verified'),
      pairState: st.pairState || 'ask',
      sysOn: !!st.sys, sysText: st.sys || '', closeSys: () => { this.navT = Date.now(); this.setState({ sys: '' }); },
      snackOn: !!st.snack, snackText: st.snack || '',
      screenLabel: lbl,
      areaLabel: away ? 'out of range' : 'in the area',
      areaAction: away ? 'Come back into the area' : 'Leave the area',
      areaIcon: away ? 'radar' : 'link_off',
      areaPressed: String(away),
      toggleArea: () => this.setState({ away: !away }),
      onScan: screen === 'profile:scan' || screen === 'profile:scan-any',
      scanOk: () => go(screen === 'profile:scan' ? 'profile:scan-waiting' : 'profile:favorite'),
      onWait: screen === 'profile:scan-waiting', onMyCode: screen === 'profile:my-code',
      samYes: () => go('profile:success-scan'), samNo: () => go('profile:scan-different'), samScans: () => go('profile:scanned-confirm-me'),
      scanBad: () => go('profile:mismatch'),
      otherTheme: theme === 'light' ? 'dark' : 'light',
      toggleTheme: () => { const t = theme === 'light' ? 'dark' : 'light'; this.setState({ theme: t, look: Object.assign({}, lk, lk.mode === 'system' ? {} : { mode: t }) }); },
      flows: [
        { icon: 'groups', title: 'New: group avatar (pass 14)', hint: 'Starts on Camp B members (in Chats: Camp B, then its name). Tap the edit button on the group avatar. Default from the group id, letter from the group name. Save shows it in Chats and in the group', go: () => go('group-members', 'fade', { away: false }) },
        { icon: 'badge', title: 'New: avatar in onboarding (pass 14)', hint: 'Step 5: the avatar from your new key. Shuffle changes it, Change opens the picker, Start keeps it', go: () => go('onb:identity', '', { away: false }) },
        { icon: 'face', title: 'New: choose an avatar (pass 14)', hint: 'Settings: tap your avatar. Shuffle, switch Shapes, Emoji and Letter, pick a colour, Save. Settings shows the new one; Use default goes back to the one from your key', go: () => go('settings', 'fade', { away: false }) },
        { icon: 'new_releases', title: 'New: chats list (pass 13)', hint: 'One list, no sections. Long press the bitMessages title: a 5 s countdown snackbar with Cancel; the phone vibrates each second and locking the screen stops it (nothing is erased). Tap 3 nearby for the network sheet. Rows open their chats', go: () => go('home', 'fade', { away: false }) },
        { icon: 'public', title: 'New: Live area (pass 13)', hint: 'Tap Alex #B71C’s power bank question: react, Reply, Info, Select, Hide. Reply, then Send. Search at the top. Reactions work here as in a private chat', go: () => go('live', 'x-fwd', { away: false }) },
        { icon: 'bookmark', title: 'New: Saved messages (pass 13)', hint: 'Same chat screen as a private chat, with no ticks or profile. Replies to yourself work. Your own markers on messages, as on the Saved board', go: () => go('chat', 'x-fwd', { chatOv: 'saved-v2', away: false }) },
        { icon: 'person', title: '1 Onboarding', hint: 'Continue, Continue, Allow; step 4 Turn on the assistant; Show my QR code; Start', go: () => go('onb:welcome', '', { away: false, noBuiltin: false }) },
        { icon: 'chat', title: '2 Chat, profile, message actions', hint: 'Tap Sam K. (shared axis), the title pill (shared element), long press a message, the menu', go: () => go('home', 'fade') },
        { icon: 'attach_file', title: '3 Attach photos', hint: 'In the chat: attach, select, Send. The bubble rises from the composer', go: () => go('chat', 'x-fwd') },
        { icon: 'group', title: '4 Group and members', hint: 'Chats: tap Camp B, then the title pill', go: () => go('home', 'fade') },
        { icon: 'person_add', title: '5 People, profile, pairing', hint: 'People: tap a person; Pair for fast transfer; Block', go: () => go('people', 'fade') },
        { icon: 'verified', title: '6 Verify a peer', hint: 'Verify, Simulate scan, then Sam taps Codes match or Codes are different. Or Compare safety number instead', go: () => go('profile:favorite', '', { ret: 'people' }) },
        { icon: 'settings', title: '7 Settings subpages and wipe', hint: 'Settings: Network (scroll: small title), back; Appearance; Emergency wipe, hold 3 s', go: () => go('settings', 'fade') },
        { icon: 'link_off', title: '8 Leave the area', hint: 'Turns on "Leave the area"; open Outbox', go: () => go('home', 'fade', { away: true }) },
        { icon: 'keyboard_arrow_down', title: '9 Long message, keyboard open', hint: 'Composer grows to 5 lines, then scrolls', go: () => go('chat', '', { chatOv: 'typing-long' }) },
        { icon: 'neurology', title: '10 Assistant chat', hint: 'Chats: tap Assistant. The title pill switches the model; tune opens Answer settings; long press an answer for tools', go: () => go('aichat', 'x-fwd') },
        { icon: 'bookmark', title: '11 Saved messages', hint: 'Chats: tap Saved messages. The same chat screen as a private chat, without ticks. Forward any message to it: long press, Forward', go: () => go('chat', 'x-fwd', { chatOv: 'saved-v2' }) },
        { icon: 'alternate_email', title: '12 Assistant in a group', hint: 'Tap Assistant in the list, then Send to group. Menu: Notifications', go: () => go('group', 'x-fwd', { groupOv: 'ai-mention' }) },
        { icon: 'settings_voice', title: '13 Live talk', hint: 'Chat with Sam: the mic button in the top bar, Start', go: () => go('chat', 'x-fwd', { chatOv: 'radio-offer' }) },
        { icon: 'mood', title: '14 Big emoji, typing, search', hint: 'Big emoji in the chat; the menu has Search in chat', go: () => go('chat', 'x-fwd', { chatOv: 'big-emoji' }) },
        { icon: 'smart_toy', title: '15 A friend offers a model', hint: 'Sam offers Gemma 4 E2B in the chat', go: () => go('chat', 'x-fwd', { chatOv: 'model-offer' }) },
        { icon: 'tune', title: '16 AI settings', hint: 'Settings > AI assistant: model, what it can read, wipe; Privacy: Saved messages toggle', go: () => go('settings:ai', 'x-fwd', { ret: '' }) },
        { icon: 'download', title: '17 Onboarding, phone without a built-in model', hint: 'Step 4 offers Gemma 4 E2B, 2.58 GB', go: () => go('onb:assistant-download', '', { away: false, noBuiltin: true }) },
        { icon: 'psychology', title: '18 Assistant: think, switch model', hint: 'Think chip on, then tap Thought for 7 s. Title pill: pick Qwen3 4B, or download DeepSeek on Wi-Fi', go: () => go('aichat', 'x-fwd', { aiOv: 'thinking' }) },
        { icon: 'add_photo_alternate', title: '19 Assistant: ask about a photo', hint: 'Send the attached photo. With Qwen3 4B the photo button says it reads text only and offers Switch', go: () => go('aichat', 'x-fwd', { aiOv: 'photo' }) },
        { icon: 'auto_awesome', title: '20 Assistant tools in a chat with Sam', hint: 'Long press Sam’s message, Ask the assistant: Translate, Suggest replies, Summarise today. Menu: Summarise today', go: () => go('chat', 'x-fwd') },
        { icon: 'palette', title: '21 Appearance: colour', hint: 'Settings > Appearance: pick Teal or Pink. The whole prototype changes colour. Wallpaper colours greys out the swatches', go: () => go('look', 'x-fwd') },
        { icon: 'contrast', title: '22 Pure black', hint: 'Tap Dark, then turn on Pure black. Open a chat to see it', go: () => go('look', 'x-fwd') },
        { icon: 'format_size', title: '23 Text size in chats', hint: 'Drag the slider to 20. The preview and every chat show bigger message text; bubbles keep their shape', go: () => go('look', 'x-fwd') },
        { icon: 'wallpaper', title: '24 Chat background', hint: 'Swipe the Light and Dark previews, tap a big tile to use it, or More backgrounds, a preview, Set background. Open Chat with Sam', go: () => go('look', 'x-fwd') }
      ]
    };
  }
}
return Component;
});
