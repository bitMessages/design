DC.board("MsgMenu", [{"t":"el","tag":"div","props":[["data-ts",{"p":["ts"]}],["style","position: absolute; inset: 0; z-index: 8; font-family: var(--font-plain); color: var(--on-surface)"]],"kids":[{"t":"el","tag":"button","props":[["type","button"],["class","mm-scrim anim-scrim"],["aria-label","Close message actions"],["onClick",{"p":["close"]}]],"kids":[]},{"t":"el","tag":"div","props":[["style",{"s":["position: absolute; left: 16px; right: 16px; top: ",{"p":["top"]},"; display: flex; flex-direction: column; align-items: ",{"p":["align"]},"; gap: 8px"]}]],"kids":[{"t":"if","value":{"p":["reactOn"]},"kids":[{"t":"el","tag":"div","props":[["role","group"],["aria-label","Reactions"],["class","anim-menu"],["style",{"s":["transform-origin: ",{"p":["origin"]},"; display: flex; gap: 0; padding: 4px; border-radius: var(--corner-full); background: var(--surface-container-high); box-shadow: var(--elevation-level2)"]}]],"kids":[{"t":"for","list":{"p":["reactions"]},"as":"r","kids":[{"t":"el","tag":"button","props":[["type","button"],["class","mm-emo"],["aria-label",{"p":["r","label"]}],["aria-pressed",{"p":["r","pressed"]}],["onClick",{"p":["r","pick"]}]],"kids":[{"t":"text","parts":[{"p":["r","emoji"]}]}]}]},{"t":"el","tag":"button","props":[["type","button"],["class","mm-emo mm-more"],["aria-label","More reactions"],["aria-haspopup","dialog"],["onClick",{"p":["more"]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["aria-hidden","true"]],"kids":["add_reaction"]}]}]}]},{"t":"el","tag":"div","props":[["class","anim-lift"],["style",{"s":["max-width: 288px; box-sizing: border-box; padding: 8px 12px; border-radius: ",{"p":["radius"]},"; background: ",{"p":["bg"]},"; color: ",{"p":["fg"]},"; display: flex; flex-direction: column; gap: 2px"]}],["aria-hidden","true"]],"kids":[{"t":"if","value":{"p":["who"]},"kids":[{"t":"el","tag":"span","props":[["class","title-small"]],"kids":[{"t":"text","parts":[{"p":["who"]}]}]}]},{"t":"el","tag":"span","props":[["class","body-large"]],"kids":[{"t":"text","parts":[{"p":["text"]}]}]},{"t":"el","tag":"span","props":[["class","label-small"],["style","align-self: flex-end"]],"kids":[{"t":"text","parts":[{"p":["time"]}]}]}]},{"t":"el","tag":"div","props":[["role","menu"],["aria-label","Message actions"],["class","anim-menu"],["style",{"s":["transform-origin: ",{"p":["origin"]},"; min-width: 232px; padding: 8px 0; border-radius: var(--corner-large); background: var(--surface-container-high); box-shadow: var(--elevation-level2)"]}]],"kids":[{"t":"for","list":{"p":["items"]},"as":"it","kids":[{"t":"el","tag":"button","props":[["type","button"],["role","menuitem"],["class","mm-item"],["style",{"s":["color: ",{"p":["it","color"]}]}],["onClick",{"p":["it","pick"]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["aria-hidden","true"]],"kids":[{"t":"text","parts":[{"p":["it","icon"]}]}]},{"t":"el","tag":"span","props":[["class","body-large"]],"kids":[{"t":"text","parts":[{"p":["it","label"]}]}]}]}]}]}]}]}], function (DCLogic, React) {
class Component extends DCLogic {
  renderVals() {
    const d = this.props.data || { out: false, who: '', text: 'Battery at 40%. I stay near the tent.', time: '14:05' };
    const pick = (k) => () => { if (this.props.onPick) this.props.onPick(k); };
    const V = 'var(--on-surface)';
    const items = d.live ? [
      { key: 'reply', icon: 'reply', label: 'Reply' },
      { key: 'copy', icon: 'content_copy', label: 'Copy' },
      { key: 'private', icon: 'lock', label: 'Message privately' },
      { key: 'block', icon: 'block', label: 'Block' }
    ] : [
      { key: 'reply', icon: 'reply', label: 'Reply' },
      { key: 'copy', icon: 'content_copy', label: 'Copy' },
      { key: 'forward', icon: 'forward', label: 'Forward' },
      { key: 'info', icon: 'info', label: 'Info' }
    ].concat(d.group || d.noAi ? [] : [{ key: 'assist', icon: 'auto_awesome', label: 'Ask the assistant' }]).concat([
      { key: 'delete', icon: 'delete', label: 'Delete on this phone', danger: true }
    ]);
    // Protocol order: the index is what the REACTION payload carries (0-5). Never reorder.
    const R = [['\u{1F44D}', 'thumbs up', 'thumbs-up'], ['\u2764\uFE0F', 'red heart', 'heart'], ['\u{1F602}', 'face with tears of joy', 'joy'], ['\u{1F62E}', 'face with open mouth', 'open-mouth'], ['\u{1F622}', 'crying face', 'cry'], ['\u{1F64F}', 'folded hands', 'folded-hands']];
    return {
      ts: d.ts, top: (d.top ?? 220) + 'px',
      align: d.out ? 'flex-end' : 'flex-start',
      origin: d.out ? 'top right' : 'top left',
      radius: d.out ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
      bg: d.out ? 'var(--primary-container)' : 'var(--surface-container-high)',
      fg: d.out ? 'var(--on-primary-container)' : 'var(--on-surface)',
      who: d.who || '', text: d.text, time: d.time,
      close: pick('close'),
      // Reactions exist in private chats only: no emoji row in groups or in the Live area.
      reactOn: !d.live && !d.group,
      // Several reactions per person (pass 5): mine is a list of emoji; a number is the old single index.
      reactions: (() => { const m = (Array.isArray(d.mine) ? d.mine : (d.mine == null ? [] : [d.mine])).map((x) => typeof x === 'number' ? R[x][0] : x);
        return R.map((r, i) => { const on = m.includes(r[0]); return { emoji: r[0], pressed: on ? 'true' : 'false', label: on ? 'Remove your reaction: ' + r[1] : 'Add reaction: ' + r[1], pick: pick((on ? 'unreact:' : 'react:') + i) }; }); })(),
      more: pick('more'),
      items: items.map((it) => ({ icon: it.icon, label: it.label, color: it.danger ? 'var(--error)' : V, pick: pick(it.key) }))
    };
  }
}
return Component;
});
