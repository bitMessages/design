DC.board("Wipe", [{"t":"el","tag":"div","props":[["data-theme",{"p":["theme"]}],["style","width: 390px; height: 844px; position: relative; overflow: hidden; background: var(--surface); color: var(--on-surface); font-family: var(--font-plain); display: flex; flex-direction: column"]],"kids":[{"t":"if","value":{"p":["confirm"]},"kids":[{"t":"el","tag":"div","props":[["style",{"s":["height: ",{"p":["insetTop"]},"; flex: none"]}]],"kids":[]},{"t":"el","tag":"div","props":[["class","fb-bar"],["style",{"s":["top: ",{"p":["insetTop"]}]}]],"kids":[{"t":"el","tag":"span","props":[["class","fb-btn"]],"kids":[{"t":"global","props":[["variant","tonal"],["size","s"],["icon","close"],["aria-label","Close without erasing"],["onClick",{"p":["goBack"]}]],"kids":[],"name":"M3E.IconButton"}]}]},{"t":"el","tag":"h1","props":[["class","sr-h"]],"kids":["Emergency wipe"]},{"t":"el","tag":"div","props":[["style","flex-grow: 1; box-sizing: border-box; padding: 72px 32px 0; display: flex; flex-direction: column; gap: 16px"]],"kids":[{"t":"el","tag":"span","props":[["style","width: 64px; height: 64px; border-radius: var(--corner-full); background: var(--error-container); color: var(--on-error-container); display: flex; align-items: center; justify-content: center"],["aria-hidden","true"]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i32"]],"kids":[{"t":"text","parts":[{"p":["headIcon"]}]}]}]},{"t":"el","tag":"h2","props":[["class","headline-small"],["style","margin: 0"]],"kids":[{"t":"text","parts":[{"p":["title"]}]}]},{"t":"el","tag":"p","props":[["class","body-large"],["style","margin: 0; color: var(--on-surface-variant)"]],"kids":[{"t":"text","parts":[{"p":["body"]}]}]}]},{"t":"el","tag":"div","props":[["style",{"s":["flex: none; box-sizing: border-box; padding: 0 32px ",{"p":["bottomPad"]},"; display: flex; flex-direction: column; align-items: center; gap: 16px"]}]],"kids":[{"t":"if","value":{"p":["holding"]},"kids":[{"t":"el","tag":"div","props":[["style","width: 100%; display: flex; flex-direction: column; gap: 8px"],["role","status"]],"kids":[{"t":"global","props":[["type","linear"],["value",{"p":["progress"]}],["width",{"p":["barW"]}],["aria-label","Wipe hold progress"]],"kids":[],"name":"M3E.ProgressIndicator"}]}]},{"t":"el","tag":"button","props":[["type","button"],["class","wp-hold"],["data-proto-local",""],["data-holding",{"p":["holdAttr"]}],["aria-label","Erase all data. Press and hold for 3 seconds"],["onPointerDown",{"p":["startHold"]}],["onPointerUp",{"p":["endHold"]}],["onPointerLeave",{"p":["endHold"]}],["onContextMenu",{"p":["noMenu"]}]],"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i28"],["aria-hidden","true"]],"kids":["delete_forever"]},{"t":"el","tag":"span","props":[["class","emphasized-title-medium"]],"kids":["Hold to erase"]}]},{"t":"global","props":[["variant","text"],["size","s"],["onClick",{"p":["goBack"]}]],"kids":["Cancel"],"name":"M3E.Button"}]}]},{"t":"if","value":{"p":["done"]},"kids":[{"t":"board","props":[["theme",{"p":["theme"]}],["platform",{"p":["platform"]}],["step","welcome"]],"kids":[],"name":"Onboarding"}]},{"t":"if","value":{"p":["android"]},"kids":[{"t":"el","tag":"div","props":[["class","sys-status"],["aria-hidden","true"]],"kids":[{"t":"el","tag":"span","props":[],"kids":["14:32"]},{"t":"el","tag":"span","props":[["style","flex-grow: 1"]],"kids":[]},{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["data-fill",""]],"kids":["bluetooth"]},{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["data-fill",""]],"kids":["signal_cellular_alt"]},{"t":"el","tag":"span","props":[["class","m3e-icon i20"],["data-fill",""]],"kids":["battery_full"]}]},{"t":"el","tag":"div","props":[["class","sys-nav"],["aria-hidden","true"]],"kids":[{"t":"el","tag":"span","props":[],"kids":[]}]}]}]}], function (DCLogic, React) {
class Component extends DCLogic {
  componentWillUnmount() { clearInterval(this.iv); }
  renderVals() {
    const theme = this.props.theme ?? 'light';
    const state = this.props.state ?? 'idle';
    const err = state === 'error';
    const h = (this.state && this.state.h) || 0;
    const live = !!this.props.onNav;
    const ios = (this.props.platform ?? 'android') === 'ios';
    return {
      theme, yes: true, platform: ios ? 'ios' : 'android',
      android: !ios, insetTop: ios ? '47px' : '24px', bottomPad: ios ? '50px' : '56px',
      confirm: state !== 'done',
      done: state === 'done',
      holding: state === 'holding' || h > 0,
      holdAttr: state === 'holding' || h > 0 ? '' : undefined,
      progress: h > 0 ? h : 0.66, barW: 326,
      goBack: () => { if (this.props.onNav) this.props.onNav('back'); },
      noMenu: (e) => { if (live) e.preventDefault(); },
      startHold: () => { if (!live) return; clearInterval(this.iv); this.t0 = Date.now(); this.setState({ h: 0.01 }); this.iv = setInterval(() => { const p = (Date.now() - this.t0) / 3000; if (p >= 1) { clearInterval(this.iv); this.setState({ h: 0 }); this.props.onNav('wiped'); } else { this.setState({ h: p }); } }, 50); },
      endHold: () => { if (!live) return; clearInterval(this.iv); if (this.state && this.state.h) this.setState({ h: 0 }); },
      headIcon: err ? 'error' : 'delete_forever',
      title: err ? 'Wipe did not finish' : 'Erase everything?',
      body: err ? 'Some data is still on this phone. Hold the button again to erase it.' : 'This erases all chats, Saved messages, assistant chats and your identity. Downloaded AI models stay unless you chose to delete them in Settings. You cannot undo this.'
    };
  }
}
return Component;
});
