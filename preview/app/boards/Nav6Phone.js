DC.board("Nav6Phone", [{"t":"el","tag":"div","props":[["data-theme",{"p":["theme"]}],["class",{"p":["rootClass"]}],["style",{"s":["width: 390px; height: 844px; position: relative; overflow: hidden; background: ",{"p":["backdrop"]},"; color: var(--on-surface); font-family: var(--font-plain)"]}]],"kids":[{"t":"el","tag":"div","props":[["style",{"s":["position: absolute; inset: 0; background: var(--surface); transform-origin: 50% 40%; transform: ",{"p":["tabT"]},"; border-radius: ",{"p":["tabR"]},"; overflow: hidden"]}]],"kids":[{"t":"el","tag":"h1","props":[["class","sr-h"]],"kids":[{"t":"text","parts":[{"p":["heading"]}]}]},{"t":"if","value":{"p":["listOn"]},"kids":[{"t":"el","tag":"div","props":[["class","n6p-fade"],["aria-hidden",{"p":["listHidden"]}],["style",{"s":["position: absolute; left: 0; right: 0; top: ",{"p":["listTop"]},"; transform: translateY(",{"p":["scrollY"]},"); opacity: ",{"p":["listO"]}]}]],"kids":[{"t":"if","value":{"p":["showSummary"]},"kids":[{"t":"el","tag":"div","props":[["style","margin: 0 16px 8px; padding: 16px; border-radius: var(--corner-large); background: var(--surface-container); display: flex; gap: 12px; align-items: center"]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["aria-hidden","true"],["style","color: var(--error)"]],"kids":["error"]},{"t":"el","tag":"span","props":[["class","body-medium"],["style","flex-grow: 1"]],"kids":["1 message failed. 2 wait for someone nearby."]}]}]},{"t":"if","value":{"p":["sectionTitle"]},"kids":[{"t":"el","tag":"h2","props":[["class","title-small"],["style","margin: 0; padding: 12px 16px 4px; color: var(--on-surface-variant)"]],"kids":[{"t":"text","parts":[{"p":["sectionTitle"]}]}]}]},{"t":"for","list":{"p":["rows"]},"as":"r","kids":[{"t":"el","tag":"button","props":[["type","button"],["class","n6-row"],["aria-label",{"p":["r","aria"]}],["tabindex",{"p":["r","tabindex"]}]],"kids":[{"t":"el","tag":"span","props":[["class","n6-av title-medium"],["aria-hidden","true"],["style",{"s":["background: ",{"p":["r","avBg"]},"; color: ",{"p":["r","avFg"]}]}]],"kids":[{"t":"if","value":{"p":["r","initials"]},"kids":[{"t":"text","parts":[{"p":["r","initials"]}]}]},{"t":"if","value":{"p":["r","icon"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"]],"kids":[{"t":"text","parts":[{"p":["r","icon"]}]}]}]}]},{"t":"el","tag":"span","props":[["aria-hidden","true"],["style","flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"]],"kids":[{"t":"el","tag":"span","props":[["style","display: flex; gap: 8px; align-items: baseline"]],"kids":[{"t":"el","tag":"span","props":[["class",{"p":["r","nameCls"]}],["style","flex-grow: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"]],"kids":[{"t":"text","parts":[{"p":["r","name"]}]}]},{"t":"el","tag":"span","props":[["class","label-medium"],["style","color: var(--on-surface-variant)"]],"kids":[{"t":"text","parts":[{"p":["r","meta"]}]}]}]},{"t":"el","tag":"span","props":[["style","display: flex; gap: 8px; align-items: center"]],"kids":[{"t":"el","tag":"span","props":[["class","body-medium"],["style",{"s":["flex-grow: 1; min-width: 0; color: ",{"p":["r","subColor"]},"; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"]}]],"kids":[{"t":"text","parts":[{"p":["r","sub"]}]}]},{"t":"if","value":{"p":["r","unread"]},"kids":[{"t":"el","tag":"span","props":[["class","emphasized-label-small"],["style","flex: none; min-width: 20px; height: 20px; box-sizing: border-box; padding: 0 6px; border-radius: var(--corner-full); background: var(--tertiary); color: var(--on-tertiary); display: flex; align-items: center; justify-content: center"]],"kids":[{"t":"text","parts":[{"p":["r","unread"]}]}]}]}]}]}]}]}]}]},{"t":"if","value":{"p":["inSearch"]},"kids":[{"t":"el","tag":"section","props":[["aria-label",{"p":["resultsLabel"]}],["class","n6-scroll n6-fadein"],["style",{"s":["position: absolute; left: 0; right: 0; top: ",{"p":["sTop"]},"; bottom: ",{"p":["sBottom"]},"; overflow-y: auto; opacity: ",{"p":["sO"]}]}]],"kids":[{"t":"el","tag":"div","props":[["aria-live","polite"],["class","sr-h"]],"kids":[{"t":"text","parts":[{"p":["announce"]}]}]},{"t":"if","value":{"p":["showRecents"]},"kids":[{"t":"el","tag":"div","props":[["style","display: flex; align-items: center; padding: 4px 4px 0 16px"]],"kids":[{"t":"el","tag":"h2","props":[["class","title-small"],["style","margin: 0; flex-grow: 1; color: var(--on-surface-variant)"]],"kids":["Recent searches"]},{"t":"global","props":[["variant","text"],["size","s"],["onClick",{"p":["clearRecents"]}]],"kids":["Clear all"],"name":"M3E.Button"}]},{"t":"for","list":{"p":["recents"]},"as":"h","kids":[{"t":"el","tag":"div","props":[["style","display: flex; align-items: center; padding-right: 4px"]],"kids":[{"t":"el","tag":"button","props":[["type","button"],["class","n6-rq"],["aria-label",{"p":["h","aria"]}],["onClick",{"p":["h","pick"]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["aria-hidden","true"],["style","color: var(--on-surface-variant)"]],"kids":["history"]},{"t":"el","tag":"span","props":[["class","body-large"],["aria-hidden","true"]],"kids":[{"t":"text","parts":[{"p":["h","q"]}]}]}]},{"t":"el","tag":"button","props":[["type","button"],["class","n6-ib"],["aria-label",{"p":["h","removeAria"]}],["onClick",{"p":["h","remove"]}],["style","width: 48px; height: 48px"]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["aria-hidden","true"]],"kids":["close"]}]}]}]}]},{"t":"if","value":{"p":["emptyQ"]},"kids":[{"t":"el","tag":"h2","props":[["class","title-small"],["style","margin: 0; padding: 12px 16px 4px; color: var(--on-surface-variant)"]],"kids":[{"t":"text","parts":[{"p":["allTitle"]}]}]},{"t":"for","list":{"p":["rows"]},"as":"r","kids":[{"t":"el","tag":"button","props":[["type","button"],["class","n6-row"],["aria-label",{"p":["r","aria"]}]],"kids":[{"t":"el","tag":"span","props":[["class","n6-av title-medium"],["aria-hidden","true"],["style",{"s":["background: ",{"p":["r","avBg"]},"; color: ",{"p":["r","avFg"]}]}]],"kids":[{"t":"if","value":{"p":["r","initials"]},"kids":[{"t":"text","parts":[{"p":["r","initials"]}]}]},{"t":"if","value":{"p":["r","icon"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"]],"kids":[{"t":"text","parts":[{"p":["r","icon"]}]}]}]}]},{"t":"el","tag":"span","props":[["aria-hidden","true"],["style","flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"]],"kids":[{"t":"el","tag":"span","props":[["style","display: flex; gap: 8px; align-items: baseline"]],"kids":[{"t":"el","tag":"span","props":[["class",{"p":["r","nameCls"]}],["style","flex-grow: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"]],"kids":[{"t":"text","parts":[{"p":["r","name"]}]}]},{"t":"el","tag":"span","props":[["class","label-medium"],["style","color: var(--on-surface-variant)"]],"kids":[{"t":"text","parts":[{"p":["r","meta"]}]}]}]},{"t":"el","tag":"span","props":[["class","body-medium"],["style",{"s":["min-width: 0; color: ",{"p":["r","subColor"]},"; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"]}]],"kids":[{"t":"text","parts":[{"p":["r","sub"]}]}]}]}]}]}]},{"t":"for","list":{"p":["groups"]},"as":"g","kids":[{"t":"el","tag":"h2","props":[["class","title-small"],["style","margin: 0; padding: 12px 16px 4px; color: var(--on-surface-variant)"]],"kids":[{"t":"text","parts":[{"p":["g","title"]}]}]},{"t":"for","list":{"p":["g","rows"]},"as":"r","kids":[{"t":"el","tag":"button","props":[["type","button"],["class","n6-row"],["aria-label",{"p":["r","aria"]}],["onClick",{"p":["r","pick"]}]],"kids":[{"t":"el","tag":"span","props":[["class","n6-av title-medium"],["aria-hidden","true"],["style",{"s":["background: ",{"p":["r","avBg"]},"; color: ",{"p":["r","avFg"]}]}]],"kids":[{"t":"if","value":{"p":["r","initials"]},"kids":[{"t":"text","parts":[{"p":["r","initials"]}]}]},{"t":"if","value":{"p":["r","icon"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"]],"kids":[{"t":"text","parts":[{"p":["r","icon"]}]}]}]}]},{"t":"el","tag":"span","props":[["aria-hidden","true"],["style","flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"]],"kids":[{"t":"el","tag":"span","props":[["style","display: flex; gap: 8px; align-items: baseline"]],"kids":[{"t":"el","tag":"span","props":[["class","title-medium"],["style","flex-grow: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"]],"kids":[{"t":"text","parts":[{"p":["r","a"]}]},{"t":"el","tag":"mark","props":[["class","n6-hl"]],"kids":[{"t":"text","parts":[{"p":["r","b"]}]}]},{"t":"text","parts":[{"p":["r","c"]}]}]},{"t":"el","tag":"span","props":[["class","label-medium"],["style","color: var(--on-surface-variant)"]],"kids":[{"t":"text","parts":[{"p":["r","meta"]}]}]}]},{"t":"el","tag":"span","props":[["class","body-medium"],["style","min-width: 0; color: var(--on-surface-variant); white-space: nowrap; overflow: hidden; text-overflow: ellipsis"]],"kids":[{"t":"text","parts":[{"p":["r","sa"]}]},{"t":"el","tag":"mark","props":[["class","n6-hl"]],"kids":[{"t":"text","parts":[{"p":["r","sb"]}]}]},{"t":"text","parts":[{"p":["r","sc"]}]}]}]}]}]}]},{"t":"if","value":{"p":["noResults"]},"kids":[{"t":"el","tag":"div","props":[["style","padding: 48px 32px 0; display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center"]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon"],["aria-hidden","true"],["style","font-size: 48px; width: 48px; height: 48px; color: var(--on-surface-variant)"]],"kids":["search_off"]},{"t":"el","tag":"p","props":[["class","title-medium"],["style","margin: 0"]],"kids":[{"t":"text","parts":["No results for “",{"p":["query"]},"”"]}]},{"t":"el","tag":"p","props":[["class","body-medium"],["style","margin: 0; color: var(--on-surface-variant)"]],"kids":[{"t":"text","parts":[{"p":["noResultsHint"]}]}]}]}]}]}]},{"t":"el","tag":"div","props":[["class",{"p":["hzTop"]}],["aria-hidden","true"],["style",{"s":["height: ",{"p":["hzTopH"]},"; z-index: 2"]}]],"kids":[]},{"t":"el","tag":"div","props":[["class",{"s":[{"p":["hzBot"]}," n6p-hide"]}],["aria-hidden","true"],["style",{"s":["height: ",{"p":["hzBotH"]},"; z-index: 2"]}]],"kids":[]},{"t":"if","value":{"p":["topRow"]},"kids":[{"t":"el","tag":"div","props":[["aria-hidden",{"p":["tabHidden"]}],["style",{"s":["position: absolute; left: 0; right: 0; top: ",{"p":["insetTop"]},"; height: 64px; box-sizing: border-box; padding: 0 16px; display: flex; align-items: center; gap: 8px; z-index: 3"]}]],"kids":[{"t":"if","value":{"p":["netChip"]},"kids":[{"t":"el","tag":"span","props":[["aria-hidden","true"],["class","emphasized-title-large"],["style",{"s":["flex-grow: 1; min-width: 0; white-space: nowrap; color: var(--on-surface); opacity: ",{"p":["chromeO"]}]}]],"kids":["bitMessages"]},{"t":"el","tag":"button","props":[["type","button"],["class","n6-chip n6-glass n6p-fade"],["tabindex",{"p":["tabTab"]}],["aria-label","Network: Bluetooth on, 3 people nearby. Open network details"],["style",{"s":["opacity: ",{"p":["chromeO"]},"; pointer-events: ",{"p":["chromePE"]}]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["aria-hidden","true"],["style","color: var(--primary)"]],"kids":["radar"]},{"t":"el","tag":"span","props":[["class","label-large"],["aria-hidden","true"],["style","color: var(--on-surface)"]],"kids":["3"]}]}]}]}]},{"t":"if","value":{"p":["fab"]},"kids":[{"t":"el","tag":"div","props":[["class","n6p-hide n6p-fade"],["style",{"s":["position: absolute; right: 16px; bottom: ",{"p":["fabBottom"]},"; z-index: 4; opacity: ",{"p":["chromeO"]},"; pointer-events: ",{"p":["chromePE"]}]}],["aria-hidden",{"p":["tabHidden"]}]],"kids":[{"t":"global","props":[["items",{"p":["fabItems"]}],["icon","add"],["aria-label","New chat, new group or scan QR code"]],"kids":[],"name":"M3E.FABMenu"}]}]},{"t":"el","tag":"div","props":[["class","n6p-hide"],["style",{"s":["position: absolute; left: 16px; bottom: ",{"p":["barBottom"]},"; z-index: 7; transform: translateY(",{"p":["barY"]},")"]}],["aria-hidden",{"p":["barHidden"]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["platform",{"p":["platform"]}],["sel",{"p":["tab"]}],["mode",{"p":["barMode"]}],["at",{"p":["barAt"]}],["from",{"p":["barFrom"]}],["badge",{"p":["badge"]}],["solid",{"p":["solidBar"]}],["rm",{"p":["rm"]}],["interactive",{"p":["live"]}],["onSelect",{"p":["onTab"]}],["search",{"p":["barSearch"]}],["query",{"p":["query"]}],["placeholder",{"p":["placeholder"]}],["onSearch",{"p":["onSearch"]}]],"kids":[],"name":"Nav6Bar"}]},{"t":"if","value":{"p":["kb"]},"kids":[{"t":"el","tag":"div","props":[["class","fb-kb label-large"],["aria-hidden","true"],["style",{"s":["height: ",{"p":["kbH"]},"; z-index: 6"]}]],"kids":["Keyboard"]}]}]},{"t":"el","tag":"div","props":[["class","sys-status"],["aria-hidden","true"],["style",{"s":["height: ",{"p":["statusH"]},"; z-index: 9"]}]],"kids":[{"t":"el","tag":"span","props":[],"kids":["18:20"]},{"t":"el","tag":"span","props":[["style","flex-grow: 1"]],"kids":[]},{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["data-fill",""]],"kids":["bluetooth"]},{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["data-fill",""]],"kids":["signal_cellular_alt"]},{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["data-fill",""]],"kids":["battery_full"]}]},{"t":"el","tag":"div","props":[["class","sys-nav"],["aria-hidden","true"],["style",{"s":["height: ",{"p":["insetBottom"]},"; z-index: 9"]}]],"kids":[{"t":"el","tag":"span","props":[],"kids":[]}]}]}], function (DCLogic, React) {
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { tab: null, search: false, q: '', recents: null, picked: '' }; }
  renderVals() {
    const live = !!this.props.interactive;
    const st = this.state;
    const ios = (this.props.platform ?? 'android') === 'ios';
    const rm = !!this.props.rm;
    const insetTop = ios ? 47 : 24, insetBottom = ios ? 34 : 24;
    const tab = live ? (st.tab || (this.props.tab ?? 'chats')) : (this.props.tab ?? 'chats');
    const S0 = live ? (st.search ? (st.q ? 'search-typed' : 'search-empty') : 'idle') : (this.props.state ?? 'idle');
    const barStates = ['pressed', 'drag', 'longpress', 'stretch', 'focus'];
    const searchOpen = ['search-empty', 'search-results', 'search-none', 'search-back', 'search-typed'].includes(S0);
    const expanding = S0 === 'search-expanding';
    const back = S0 === 'search-back';
    const scrolled = S0 === 'scrolled';
    const hasSearch = tab === 'chats' || tab === 'people';
    const msgs = this.props.msgs ?? true;
    let q = live ? st.q : (S0 === 'search-results' ? (this.props.query ?? 'sa') : (S0 === 'search-none' ? 'zebra' : (back ? 'sa' : '')));
    if (!live && S0 === 'search-results' && !q) q = 'sa';
    const V = 'var(--on-surface-variant)';
    const idc = (n) => ({ avBg: 'var(--id-' + n + '-container)', avFg: 'var(--on-id-' + n + '-container)' });

    // Tab content (switches instantly, the approved rule).
    const CH = [
      { n: 'Mariam Beridze', i: 'M', id: 0, t: '14:32', s: 'See you at the north gate at 18:00' },
      { n: 'Sam K.', i: 'S', id: 5, t: '14:10', s: 'Battery at 40%. I stay near the tent.', u: 2 },
      { n: 'Camp B', g: 1, id: 6, t: '13:58', s: 'Ana: Water point moved, same place as yesterday', u: 5 },
      { n: 'Levan', i: 'L', id: 2, t: '12:40', s: 'Queued: Did you get the map photo?' },
      { n: 'Nino', i: 'N', id: 3, t: '11:02', s: 'Thanks, got it' },
      { n: 'Hike crew', g: 1, id: 1, t: 'Mon', s: 'Salome: I will bring the stove' },
      { n: 'Market square', g: 1, id: 7, t: 'Sun', s: 'Giorgi: Closing in 10 minutes' },
      { n: 'Tamar', i: 'T', id: 4, t: 'Sat', s: 'Ok, tomorrow then' },
      { n: 'Dato', i: 'D', id: 1, t: 'Fri', s: 'Did the relay work?' }
    ];
    const PP = [
      { n: 'Ana', i: 'A', id: 4, s: 'Nearby, verified' },
      { n: 'Giorgi', i: 'G', id: 7, s: 'Seen 2 h ago' },
      { n: 'Levan', i: 'L', id: 2, s: 'Out of range' },
      { n: 'Mariam Beridze', i: 'M', id: 0, s: 'Nearby, verified' },
      { n: 'Nino', i: 'N', id: 3, s: 'Seen yesterday' },
      { n: 'Salome', i: 'S', id: 1, s: 'Via 2 hops' },
      { n: 'Sam K.', i: 'S', id: 5, s: 'Nearby' },
      { n: 'Tamar', i: 'T', id: 4, s: 'Seen 3 days ago' }
    ];
    const OB = [
      { n: 'Camp B', icon: 'error', bg: 'var(--error-container)', fg: 'var(--on-error-container)', s: 'Photo, 2.4 MB. Failed, tap to retry', t: '13:40', err: 1 },
      { n: 'Levan', i: 'L', id: 2, s: 'Did you get the map photo?', t: '12:40' },
      { n: 'Dato', i: 'D', id: 1, s: 'Yes, see you there', t: 'Fri' }
    ];
    const SE = [
      { n: 'Profile and name', icon: 'account_circle' }, { n: 'Network and Bluetooth', icon: 'bluetooth' }, { n: 'Privacy and safety', icon: 'shield' },
      { n: 'Notifications', icon: 'notifications' }, { n: 'Appearance', icon: 'palette' }, { n: 'Storage and data', icon: 'storage' }, { n: 'Emergency wipe', icon: 'delete_forever' }, { n: 'About', icon: 'info' }
    ];
    const rowOf = (o, kind) => {
      const ic = !o.i && !!(o.icon || o.g);
      const c = o.bg ? { avBg: o.bg, avFg: o.fg } : (o.icon ? { avBg: 'var(--surface-container-high)', avFg: V } : idc(o.id));
      return Object.assign({
        initials: o.i || '', icon: o.i ? '' : (o.icon || (o.g ? 'group' : '')), name: o.n, sub: o.s || '', meta: o.t || '', unread: o.u ? String(o.u) : '',
        nameCls: o.u ? 'emphasized-title-medium' : 'title-medium', subColor: o.err ? 'var(--error)' : V,
        aria: kind === 'settings' ? o.n : (o.n + (o.s ? ', ' + o.s : '') + (o.t ? ', ' + o.t : '') + (o.u ? ', ' + o.u + ' unread' : '')),
        tabindex: (searchOpen || expanding) ? '-1' : '0'
      }, c, { _ic: ic });
    };
    const rows = tab === 'chats' ? CH.map((o) => rowOf(o)) : tab === 'people' ? PP.map((o) => rowOf(o)) : tab === 'outbox' ? OB.map((o) => rowOf(o)) : SE.map((o) => rowOf(o, 'settings'));
    const heading = { chats: 'Chats', people: 'People', outbox: 'Outbox', settings: 'Settings' }[tab];

    // Search results.
    const split = (text, needle) => {
      const k = needle ? text.toLowerCase().indexOf(needle.toLowerCase()) : -1;
      if (k < 0) return [text, '', ''];
      return [text.slice(0, k), text.slice(k, k + needle.length), text.slice(k + needle.length)];
    };
    const openRes = (what) => () => { const rc = (st.recents || ['camp', 'Levan', 'map photo']).filter((x) => x !== q); this.setState({ recents: [q].concat(rc).slice(0, 5), search: false, q: '', picked: what }); };
    const mk = (o, sub, meta, kind) => {
      const [a, b, c] = split(o.n, q); const [sa, sb, sc] = kind === 'msg' ? split(sub, q) : [sub, '', ''];
      return Object.assign({ initials: o.i || '', icon: o.i ? '' : (o.g ? 'group' : ''), a, b, c, sa, sb, sc, meta: meta || '', aria: o.n + ', ' + sub, pick: openRes(o.n) }, idc(o.id));
    };
    const hit = (s) => q && s.toLowerCase().includes(q.toLowerCase());
    const gChats = CH.filter((o) => hit(o.n)).map((o) => mk(o, o.s, o.t));
    const gPeople = PP.filter((o) => hit(o.n)).map((o) => mk(o, o.s, ''));
    const gMsgs = msgs ? CH.filter((o) => hit(o.s)).map((o) => mk(o, o.s, o.t, 'msg')) : [];
    // In place (Dec 12): each tab searches what it shows. Chats: chat names, then message text (phase 2). People: people.
    let groups = [];
    if (q) {
      if (tab === 'people') groups.push({ title: 'People', rows: gPeople });
      else { groups.push({ title: 'Chats', rows: gChats }); if (msgs) groups.push({ title: 'Messages', rows: gMsgs }); }
      groups = groups.filter((g) => g.rows.length);
    }
    const total = groups.reduce((n, g) => n + g.rows.length, 0);
    const recentsList = live ? (st.recents || ['camp', 'Levan', 'map photo']) : ['camp', 'Levan', 'map photo'];
    const recents = recentsList.map((r) => ({ q: r, aria: 'Recent search: ' + r, removeAria: 'Remove ' + r + ' from recent searches', pick: () => this.setState({ q: r }), remove: () => this.setState({ recents: recentsList.filter((x) => x !== r) }) }));
    const nearby = [PP[6], PP[3], PP[0], PP[4]].map((o) => Object.assign({ initials: o.i, name: o.n.split(' ')[0], aria: o.n + ', nearby. Open chat', pick: openRes(o.n) }, idc(o.id)));

    // Keyboard and bar: while search is open the bar stays and rides on the keyboard; it only hides on scroll.
    const kbOn = (searchOpen && !back) || expanding;
    const kbH = ios ? 336 : 300;
    const barHidden = scrolled;
    const inSearch = searchOpen;
    const barSearch = !hasSearch ? 'hidden' : (expanding ? 'opening' : (back ? 'back' : (searchOpen ? 'open' : 'button')));
    const barBottomV = kbOn ? kbH + 8 : insetBottom + 8;
    const close = () => { this.setState({ search: false, q: '' }); };
    return {
      theme: this.props.theme ?? 'light', platform: ios ? 'ios' : 'android', rootClass: rm ? 'rm' : '',
      tab, heading, live, rm, badge: 1, solidBar: !!this.props.solid,
      backdrop: back ? 'var(--surface)' : 'var(--surface)',
      insetTop: insetTop + 'px', insetBottom: insetBottom + 'px', statusH: insetTop + 'px',
      listTop: (insetTop + ((tab === 'chats' || tab === 'people') ? 64 : 8)) + 'px',
      scrollY: scrolled ? '-212px' : '0px',
      rows: tab === 'outbox' || tab === 'settings' ? rows : rows,
      sectionTitle: tab === 'outbox' ? 'Waiting to send' : (tab === 'settings' ? '' : ''),
      showSummary: tab === 'outbox',
      topRow: hasSearch, netChip: tab === 'chats',
      chromeO: (searchOpen || expanding) ? (expanding ? '0.25' : '0') : '1',
      tabHidden: String(searchOpen), tabTab: searchOpen ? '-1' : '0', chromePE: (searchOpen || expanding) ? 'none' : 'auto',
      fab: tab === 'chats',
      fabBottom: (scrolled ? insetBottom + 16 : insetBottom + 8 + 64 + 56 + 16) + 'px',
      fabItems: [{ icon: 'chat', label: 'New chat' }, { icon: 'group', label: 'New group' }, { icon: 'qr_code_scanner', label: 'Scan QR code' }],
      hzTop: 'n6-hz n6-hz-t' + (this.props.solid ? ' solid' : ''), hzBot: 'n6-hz n6-hz-b' + (this.props.solid ? ' solid' : ''),
      hzTopH: (insetTop + (hasSearch && !inSearch ? 64 : 0) + 24) + 'px',
      hzBotH: (barHidden ? insetBottom + 16 : (kbOn ? kbH + 8 + 64 + 24 : insetBottom + 8 + 64 + (tab === 'chats' || tab === 'people' ? 56 + 32 : 40))) + 'px',
      barBottom: barBottomV + 'px', barY: barHidden ? 'calc(100% + 48px)' : '0px', barHidden: String(barHidden),
      barMode: barStates.includes(S0) ? S0 : 'idle', barAt: Number(this.props.at ?? 1), barFrom: this.props.from ?? 'chats',
      onTab: (id) => { if (live) this.setState({ tab: id, search: false, q: '' }); },
      tabT: 'none', tabR: '0px',
      // Search in place: the list area shows the tab's search state; the field lives in the bar.
      listOn: !inSearch, listHidden: String(expanding), listO: expanding ? '0.5' : '1',
      inSearch, resultsLabel: tab === 'people' ? 'Search results, People' : 'Search results, Chats',
      sTop: (insetTop + 8) + 'px', sBottom: (barBottomV + 64 + 8) + 'px', sO: back ? '0.7' : '1',
      showRecents: !q && recentsList.length > 0, emptyQ: !q, allTitle: tab === 'people' ? 'Everyone' : 'All chats',
      recents, clearRecents: () => this.setState({ recents: [] }),
      groups, noResults: !!q && total === 0, query: q,
      noResultsHint: tab === 'people' ? 'Search looks at names and nicknames of people on this phone.' : (msgs ? 'Search looks in chat names and message text on this phone.' : 'Search looks in chat names. Message text comes in a later update.'),
      announce: q ? (total ? (total + (total === 1 ? ' result' : ' results')) : 'No results') : '',
      kb: kbOn, kbH: kbH + 'px',
      barSearch, placeholder: tab === 'people' ? 'Search people' : 'Search chats',
      onSearch: (e) => {
        if (!live) return;
        if (e === 'open') this.setState({ search: true, q: '' });
        else if (e === 'close') close();
        else if (e.indexOf('q:') === 0) this.setState({ q: e.slice(2) });
      }
    };
  }
}
return Component;
});
