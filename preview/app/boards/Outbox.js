DC.board("Outbox", [{"t":"el","tag":"div","props":[["data-theme",{"p":["theme"]}],["data-ts",{"p":["ts"]}],["style","width: 390px; height: 844px; position: relative; overflow: hidden; background: var(--surface); color: var(--on-surface); font-family: var(--font-plain)"]],"kids":[{"t":"el","tag":"h1","props":[["class","sr-h"]],"kids":["Outbox"]},{"t":"el","tag":"div","props":[["style",{"s":["position: absolute; left: 0; right: 0; top: ",{"p":["listTop"]},"; bottom: ",{"p":["listBottom"]},"; overflow: hidden; box-sizing: border-box; padding: 0 16px 16px; display: flex; flex-direction: column; gap: 12px"]}]],"kids":[{"t":"el","tag":"div","props":[["style","padding: 16px 0 4px; display: flex; flex-direction: column; gap: 4px"]],"kids":[{"t":"el","tag":"h2","props":[["class","headline-small"],["style","margin: 0"]],"kids":[{"t":"text","parts":[{"p":["summary"]}]}]},{"t":"el","tag":"span","props":[["class","body-medium"],["style","color: var(--on-surface-variant)"]],"kids":[{"t":"text","parts":[{"p":["subline"]}]}]}]},{"t":"for","list":{"p":["items"]},"as":"it","kids":[{"t":"global","props":[["variant","outlined"],["aria-label",{"p":["it","aria"]}]],"kids":[{"t":"el","tag":"div","props":[["style","display: flex; flex-direction: column; gap: 12px"]],"kids":[{"t":"el","tag":"div","props":[["style","display: flex; gap: 12px; align-items: center"]],"kids":[{"t":"el","tag":"span","props":[["class","title-medium"],["style",{"s":["width: 40px; height: 40px; flex: none; border-radius: var(--corner-full); background: ",{"p":["it","avBg"]},"; color: ",{"p":["it","avFg"]},"; display: flex; align-items: center; justify-content: center"]}],["aria-hidden","true"]],"kids":[{"t":"text","parts":[{"p":["it","initials"]}]}]},{"t":"el","tag":"div","props":[["style","flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"]],"kids":[{"t":"el","tag":"span","props":[["class","title-medium"]],"kids":[{"t":"text","parts":[{"p":["it","name"]}]}]},{"t":"el","tag":"span","props":[["class","body-medium"],["style","color: var(--on-surface-variant); white-space: nowrap; overflow: hidden; text-overflow: ellipsis"]],"kids":[{"t":"text","parts":[{"p":["it","preview"]}]}]}]}]},{"t":"el","tag":"div","props":[["style","display: flex; flex-direction: column; gap: 4px"]],"kids":[{"t":"el","tag":"span","props":[["class","body-small"],["style",{"s":["display: flex; align-items: center; gap: 6px; color: ",{"p":["it","reasonColor"]}]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["aria-hidden","true"]],"kids":[{"t":"text","parts":[{"p":["it","reasonIcon"]}]}]},{"t":"text","parts":[{"p":["it","reason"]}]}]},{"t":"if","value":{"p":["it","prog"]},"kids":[{"t":"global","props":[["type","linear"],["value",{"p":["it","prog"]}],["width",{"p":["progW"]}],["aria-hidden","true"]],"kids":[],"name":"M3E.ProgressIndicator"}]},{"t":"el","tag":"span","props":[["class","body-small"],["style","display: flex; align-items: center; gap: 6px; color: var(--on-surface-variant)"]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["aria-hidden","true"]],"kids":[{"t":"text","parts":[{"p":["it","timeIcon"]}]}]},{"t":"text","parts":[{"p":["it","left"]}]}]}]},{"t":"el","tag":"div","props":[["style","display: flex; justify-content: flex-end; gap: 8px"]],"kids":[{"t":"global","props":[["variant","text"],["size","s"]],"kids":[{"t":"text","parts":[{"p":["it","cancel"]}]}],"name":"M3E.Button"},{"t":"global","props":[["variant",{"p":["it","retryVariant"]}],["size","s"],["aria-label",{"p":["it","retryAria"]}]],"kids":[{"t":"text","parts":[{"p":["it","retry"]}]}],"name":"M3E.Button"}]}]}],"name":"M3E.Card"}]}]},{"t":"el","tag":"div","props":[["class","n6-hz n6-hz-b"],["aria-hidden","true"],["style",{"s":["height: ",{"p":["hzBotH"]},"; z-index: 2"]}]],"kids":[]},{"t":"el","tag":"div","props":[["style",{"s":["position: absolute; left: 19px; bottom: ",{"p":["barBottom"]},"; z-index: 5"]}]],"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["platform",{"p":["platform"]}],["sel","outbox"],["mode","idle"],["badge",{"p":["failedN"]}],["search","hidden"],["onSelect",{"p":["goTab"]}]],"kids":[],"name":"Nav6Bar"}]},{"t":"if","value":{"p":["android"]},"kids":[{"t":"el","tag":"div","props":[["class","sys-status"],["aria-hidden","true"]],"kids":[{"t":"el","tag":"span","props":[],"kids":["14:32"]},{"t":"el","tag":"span","props":[["style","flex-grow: 1"]],"kids":[]},{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["data-fill",""]],"kids":["bluetooth"]},{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["data-fill",""]],"kids":["signal_cellular_alt"]},{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["data-fill",""]],"kids":["battery_full"]}]},{"t":"el","tag":"div","props":[["class","sys-nav"],["aria-hidden","true"]],"kids":[{"t":"el","tag":"span","props":[],"kids":[]}]}]}]}], function (DCLogic, React) {
class Component extends DCLogic {
  renderVals() {
    const theme = this.props.theme ?? 'light';
    const ios = (this.props.platform ?? 'android') === 'ios';
    const T = ios ? 47 : 24, Bm = ios ? 34 : 24;
    const goTab = (v) => { if (this.props.onNav) this.props.onNav('tab:' + v); };
    const state = this.props.state ?? 'normal';
    const V = 'var(--on-surface-variant)';
    const item = (o) => ({
      name: o.name, initials: o.initials || o.name[0], preview: o.preview, prog: o.prog || 0, retryAria: o.retryAria || ((o.failed ? 'Send again to ' : 'Retry now to ') + o.name),
      avBg: 'var(--id-' + o.av + '-container)', avFg: 'var(--on-id-' + o.av + '-container)',
      reason: o.reason, reasonIcon: o.failed ? 'error' : o.reasonIcon, reasonColor: o.failed ? 'var(--error)' : V,
      left: o.left, timeIcon: o.failed ? 'error' : 'outbox',
      cancel: o.failed ? 'Delete' : 'Cancel',
      retry: o.failed ? 'Send again' : 'Retry now',
      retryVariant: o.failed ? 'filled' : 'tonal',
      aria: (o.group ? 'Group message to ' : 'Message to ') + o.name + ': ' + o.preview + '. ' + o.reason + '. ' + o.left
    });
    const L = { name: 'Levan', av: 2, preview: 'Did you get the map photo?' };
    const M = { name: 'Mariam Beridze', av: 0, preview: 'See you at the north gate at 18:00' };
    const S = { name: 'Sam K.', av: 5, preview: 'Reply when you are back in range' };
    const G = { name: 'Camp B', initials: 'CB', av: 6, group: true, preview: 'Fire moved to 19:30', reasonIcon: 'group', reason: 'Delivered to 3 of 7', prog: 3 / 7 };
    const GF = { name: 'Camp B', initials: 'CB', av: 6, group: true, failed: true, preview: 'Water point is closed tonight', reason: 'Not delivered to 4 members', left: 'Delivered to 3 of 7. The Outbox time limit ended', retryAria: 'Send again to the 4 members of Camp B who did not get it' };
    let items = [];
    if (state === 'normal') items = [
      Object.assign({}, L, { reasonIcon: 'link_off', reason: 'Peer out of range since 13:05', left: 'Fails in 70 h' }),
      Object.assign({}, G, { left: 'Fails in 71 h' }),
      Object.assign({}, S, { preview: 'Photo · 800 KB', reasonIcon: 'radar', reason: 'This photo goes when Sam is nearby.', left: 'Fails in 71 h' })
    ];
    if (state === 'no-peers') items = [
      Object.assign({}, M, { reasonIcon: 'radar', reason: 'No peers nearby since 14:40', left: 'Fails in 71 h' }),
      Object.assign({}, S, { reasonIcon: 'radar', reason: 'No peers nearby since 14:40', left: 'Fails in 71 h' }),
      Object.assign({}, L, { reasonIcon: 'radar', reason: 'No peers nearby since 14:40', left: 'Fails in 70 h' }),
      Object.assign({}, G, { reason: 'Waiting for 7 members', prog: 0, left: 'Fails in 71 h' })
    ];
    if (state === 'error') items = [
      Object.assign({}, M, { failed: true, reason: 'Failed: the Outbox time limit ended', left: 'Not delivered after 72 h' }),
      GF,
      Object.assign({}, S, { reasonIcon: 'link_off', reason: 'Peer out of range since 14:20', left: 'Fails in 47 h' }),
      Object.assign({}, L, { reasonIcon: 'link_off', reason: 'Peer out of range since 13:05', left: 'Fails in 46 h' })
    ];
    const n = items.length;
    const failed = items.filter((x) => x.failed).length;
    return {
      ts: (this.props.textScale && this.props.textScale !== '100') ? this.props.textScale : undefined,
      android: !ios, insetTop: T + 'px', insetBottom: Bm + 'px', listTop: T + 'px', listBottom: '0px', platform: ios ? 'ios' : 'android', failedN: failed,
      hzBotH: (Bm + 8 + 64 + 40) + 'px', barBottom: (Bm + 8) + 'px',
      theme, goTab,
      items: items.map(item),
      empty: n === 0,
      showInfo: n > 0,
      summary: n === 0 ? 'Nothing waiting' : (n - failed) + ' waiting' + (failed ? ' · ' + failed + ' failed' : ''),
      progW: 300,
      subline: n === 0 ? 'Messages to out-of-range peers and group members wait here.' : (ios ? 'Delivery is slower when the app is not open.' : 'Battery optimization can stop the app in the background.'),
      navItems: [
        { value: 'chats', icon: 'chat', label: 'Chats' },
        { value: 'people', icon: 'person', label: 'People' },
        { value: 'outbox', icon: 'outbox', label: 'Outbox', badge: failed || undefined },
        { value: 'settings', icon: 'settings', label: 'Settings' }
      ]
    };
  }
}
return Component;
});
