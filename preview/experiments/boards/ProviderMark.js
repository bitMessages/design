DC.board("ProviderMark", [{"t":"el","tag":"span","props":[["data-theme",{"p":["theme"]}],["title",{"p":["title"]}],["role","img"],["aria-label",{"p":["title"]}],["style",{"s":["width: ",{"p":["size"]},"; height: ",{"p":["size"]},"; box-sizing: border-box; flex: none; position: relative; overflow: visible; border-radius: var(--corner-medium); background: ",{"p":["bg"]},"; color: var(--on-surface-variant); display: flex; align-items: center; justify-content: center; font-family: var(--font-plain)"]}]],"kids":[{"t":"if","value":{"p":["isImg"]},"kids":[{"t":"el","tag":"img","props":[["src",{"p":["src"]}],["alt",""],["draggable","false"],["style",{"s":["width: ",{"p":["imgW"]},"; height: ",{"p":["imgW"]},"; object-fit: contain; border-radius: ",{"p":["imgR"]},"; display: block"]}]],"kids":[]}]},{"t":"if","value":{"p":["isPhone"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i24"],["aria-hidden","true"]],"kids":["smartphone"]}]},{"t":"if","value":{"p":["builtin"]},"kids":[{"t":"el","tag":"span","props":[["class","m3e-icon i16"],["data-fill",""],["aria-hidden","true"],["style","position: absolute; right: -4px; bottom: -4px; color: var(--on-surface-variant); background: var(--surface-container-highest); border: 2px solid var(--surface); border-radius: var(--corner-full)"]],"kids":["smartphone"]}]}]},{"t":"el","tag":"link","props":[["rel","stylesheet"],["href","theme/tokens.css"]],"kids":[]},{"t":"el","tag":"link","props":[["rel","stylesheet"],["href","theme/identity.css"]],"kids":[]},{"t":"el","tag":"link","props":[["rel","stylesheet"],["href","theme/a11y-scale.css"]],"kids":[]},{"t":"el","tag":"link","props":[["rel","stylesheet"],["href","theme/floating.css"]],"kids":[]},{"t":"el","tag":"link","props":[["rel","stylesheet"],["href","ds/m3e/components/bundle.css"]],"kids":[]}], function (DCLogic, React) {
class Component extends DCLogic {
  renderVals() {
    // Pass 10: marks are Ruslan's own uploaded files (Dec 15), cropped and resized to 128 px, stored as canvas assets.
    // They only say where a model comes from. Apple stays a phone icon: no Apple logo.
    // Claude is here for the canvas note only: it has no downloadable weights, so it is never in the local model list.
    const B = '/_blob/';
    const P = {
      gemma: [B + 'ff5b2e3ba430e0b41f3320ad71a34e92', 'Gemma, an open model from Google', false, true],
      gemini: [B + '5129edea093c41bb3606ef9054ecd33e', 'Gemini Nano, built into the phone', true, false],
      qwen: [B + 'c6e272991d388934143c586b3675d77a', 'Qwen, an open model from Alibaba', false, false],
      mistral: [B + '209986ee2c4cb3efba0f07afc9cdb378', 'Ministral, an open model from Mistral AI', false, false],
      deepseek: [B + '4bfda1fb0cd54168076216331e5bf3b7', 'DeepSeek, an open model', false, false],
      claude: [B + 'd404059cff76ae03b02f509b91131899', 'Claude, from Anthropic. Online only, not a local model', false, false],
      apple: ['', 'Apple Intelligence, built into the phone', false, false]
    };
    const p = P[this.props.provider] || P.gemma;
    const full = p[3];
    return { isImg: !!p[0], isPhone: !p[0], src: p[0], title: p[1], builtin: p[2],
      imgW: full ? '100%' : '70%', imgR: full ? 'var(--corner-medium)' : '0px',
      bg: full ? 'transparent' : 'var(--surface-container-highest)', size: this.props.size || '40px', theme: this.props.theme };
  }
}
return Component;
});
