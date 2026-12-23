DC.board("Album", [{"t":"el","tag":"div","props":[["style",{"s":["position: relative; width: 264px; border-radius: ",{"p":["radius"]},"; overflow: hidden; color: var(--on-surface)"]}]],"kids":[{"t":"el","tag":"button","props":[["type","button"],["class","al-open"],["aria-label",{"p":["aria"]}],["style","position: absolute; inset: 0; z-index: 0"]],"kids":[]},{"t":"el","tag":"div","props":[["aria-hidden","true"],["style",{"s":["position: relative; z-index: 1; pointer-events: none; display: grid; gap: 2px; grid-template-columns: ",{"p":["cols"]},"; grid-template-rows: ",{"p":["rows"]}]}]],"kids":[{"t":"for","list":{"p":["tiles"]},"as":"t","kids":[{"t":"el","tag":"div","props":[["style",{"s":["position: relative; overflow: hidden; grid-row: ",{"p":["t","row"]},"; background: ",{"p":["t","bg"]},"; min-height: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px"]}]],"kids":[{"t":"if","value":{"p":["t","isDone"]},"kids":[{"t":"el","tag":"span","props":[["class","label-small"],["style",{"s":["color: ",{"p":["t","fg"]}]}]],"kids":[{"t":"text","parts":[{"p":["t","photoLabel"]}]}]}]},{"t":"if","value":{"p":["t","isQueued"]},"kids":[{"t":"el","tag":"span","props":[["style","position: absolute; top: 6px; right: 6px; width: 28px; height: 28px; border-radius: var(--corner-full); background: var(--surface-container-high); color: var(--on-surface-variant); display: flex; align-items: center; justify-content: center"]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"]],"kids":["outbox"]}]}]},{"t":"if","value":{"p":["t","isPreview"]},"kids":[{"t":"el","tag":"span","props":[["style","position: absolute; inset: -12px; filter: blur(10px); display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))"]],"kids":[{"t":"el","tag":"span","props":[["style",{"s":["background: ",{"p":["t","pv1"]}]}]],"kids":[]},{"t":"el","tag":"span","props":[["style",{"s":["background: ",{"p":["t","pv2"]}]}]],"kids":[]}]}]},{"t":"if","value":{"p":["t","isNone"]},"kids":[{"t":"el","tag":"span","props":[["style",{"s":["position: relative; padding: 6px 10px; border-radius: var(--corner-full); background: ",{"p":["t","chipBg"]},"; color: var(--on-surface-variant); display: flex; align-items: center; gap: 4px"]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20"]],"kids":[{"t":"text","parts":[{"p":["t","noneIcon"]}]}]},{"t":"el","tag":"span","props":[["class","label-medium"]],"kids":[{"t":"text","parts":[{"p":["t","size"]}]}]}]}]},{"t":"if","value":{"p":["t","isLoading"]},"kids":[{"t":"el","tag":"span","props":[["style","position: relative; width: 48px; height: 48px; display: flex; align-items: center; justify-content: center; pointer-events: auto"]],"kids":[{"t":"global","props":[["type","circular"],["value",{"p":["t","progress"]}]],"kids":[],"name":"M3E.ProgressIndicator"},{"t":"el","tag":"span","props":[["style","position: absolute; inset: 0; display: flex; align-items: center; justify-content: center"]],"kids":[{"t":"global","props":[["icon","close"],["size","xs"],["aria-label","Cancel download"],["tabIndex",{"p":["minus1"]}]],"kids":[],"name":"M3E.IconButton"}]}]},{"t":"el","tag":"span","props":[["class","label-small"],["style","position: relative; color: var(--on-surface-variant)"]],"kids":[{"t":"text","parts":[{"p":["t","size"]}]}]}]},{"t":"if","value":{"p":["t","isFailed"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["style","color: var(--error)"]],"kids":["error"]},{"t":"el","tag":"span","props":[["style","pointer-events: auto"]],"kids":[{"t":"global","props":[["variant","text"],["size","xs"],["tabIndex",{"p":["minus1"]}]],"kids":["Retry"],"name":"M3E.Button"}]}]},{"t":"if","value":{"p":["t","isMore"]},"kids":[{"t":"el","tag":"span","props":[["class","headline-small"]],"kids":[{"t":"text","parts":[{"p":["t","more"]}]}]}]}]}]}]},{"t":"el","tag":"span","props":[["aria-hidden","true"],["style","position: absolute; z-index: 2; right: 6px; bottom: 6px; padding: 2px 8px; display: flex; align-items: center; gap: 4px; border-radius: var(--corner-full); background: var(--inverse-surface); color: var(--inverse-on-surface)"]],"kids":[{"t":"el","tag":"span","props":[["class","label-small"]],"kids":[{"t":"text","parts":[{"p":["time"]}]}]},{"t":"if","value":{"p":["stA"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20 anim-fade"]],"kids":["schedule"]}]},{"t":"if","value":{"p":["stB"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20 anim-fade"]],"kids":["check"]}]},{"t":"if","value":{"p":["stC"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i20 anim-fade"]],"kids":[{"t":"text","parts":[{"p":["stIcon"]}]}]}]}]}]}], function (DCLogic, React) {
class Component extends DCLogic {
  renderVals() {
    const d = this.props.data || { n: 3, size: '9 MB', out: true, time: '14:10', st: 'delivered', tiles: [{ state: 'done', id: 1 }, { state: 'done', id: 3 }, { state: 'done', id: 5 }] };
    const n = d.n;
    const shown = d.tiles.slice(0, 4);
    const raw = d.ratio ? Math.round(264 / d.ratio) : 198;
    const single = Math.max(120, Math.min(320, raw));
    const cropped = n === 1 && raw !== single;
    const layout = n === 1 ? ['1fr', single + 'px'] : n === 2 ? ['1fr 1fr', '131px'] : n === 3 ? ['1fr 1fr', '100px 100px'] : ['1fr 1fr', '131px 131px'];
    const ST = { delivered: 'done_all', read: 'done_all', sent: 'check', sending: 'schedule', queued: 'outbox', failed: 'error' };
    const STL = { delivered: 'Delivered', read: 'Read', sent: 'Sent', sending: 'Sending', queued: 'Queued', failed: 'Failed' };
    const tiles = shown.map((t, i) => {
      const more = n > 4 && i === 3 ? '+' + (n - 3) : '';
      const st = more ? 'more' : t.state;
      const id = t.id ?? i;
      const pv = st === 'none'; // decision 2.5: blurred preview is the only not-downloaded variant
      return {
        row: n === 3 && i === 0 ? '1 / span 2' : 'auto',
        bg: st === 'done' || st === 'queued' ? 'var(--id-' + id + '-container)' : 'var(--surface-container-highest)',
        fg: 'var(--on-id-' + id + '-container)',
        photoLabel: cropped ? '[photo, ' + (raw > 320 ? 'top and bottom' : 'sides') + ' cropped]' : (n === 1 && d.ratioLabel ? '[photo ' + d.ratioLabel + ']' : '[photo]'),
        isDone: st === 'done' || st === 'queued', isQueued: st === 'queued', isNone: st === 'none', isPreview: pv,
        pv1: 'var(--id-' + id + '-container)', pv2: 'var(--id-' + ((id + 3) % 8) + '-container)',
        chipBg: pv ? 'var(--surface-container-high)' : 'transparent',
        noneIcon: pv ? 'download' : 'image',
        isLoading: st === 'loading', isFailed: st === 'failed', isMore: !!more, more,
        size: t.size || '', progress: t.progress || 0
      };
    });
    const ready = d.ready ?? d.tiles.filter((t) => t.state === 'done' || t.state === 'queued').length;
    const what = n + (n === 1 ? ' photo' : ' photos');
    const aria = d.out
      ? 'You sent ' + what + ', ' + d.size + '. ' + d.time + (d.st ? '. ' + STL[d.st] : '')
      : what + ' from ' + (d.who || 'Sam') + ', ' + d.size + '. ' + ready + ' downloaded.' + (ready < n ? ' Actions: download, retry, cancel.' : '') + ' ' + d.time;
    return {
      tiles, cols: layout[0], rows: layout[1], minus1: -1,
      radius: d.out ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
      time: d.time, stIcon: d.out && d.st ? ST[d.st] : '', stA: d.out && d.st === 'sending', stB: d.out && d.st === 'sent', stC: d.out && !!d.st && d.st !== 'sending' && d.st !== 'sent', aria
    };
  }
}
return Component;
});
