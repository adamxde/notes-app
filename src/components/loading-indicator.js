class LoadingIndicator extends HTMLElement {
  constructor() {
    super();
    this.root = this.attachShadow({mode:'open'});
  }

  connectedCallback() {
    this.root.innerHTML = `
      <style>
        .loading-root{display:none;align-items:center;gap:0.6rem}
        .loading-root.show{display:flex}
        .loading-dot{width:10px;height:10px;border-radius:50%;background:var(--light);opacity:0.8;animation: blink 1s infinite}
        .loading-dot:nth-child(2){animation-delay:0.2s}
        .loading-dot:nth-child(3){animation-delay:0.4s}
        @keyframes blink{0%{opacity:0.2}50%{opacity:1}100%{opacity:0.2}}
      </style>
      <div class="loading-root" id="root" aria-hidden="true">
        <div class="loading-dot"></div>
        <div class="loading-dot"></div>
        <div class="loading-dot"></div>
        <div style="margin-left:0.5rem;color:var(--light);font-size:0.9rem">Loading...</div>
      </div>
    `;
    this.rootElement = this.root.querySelector('#root');
  }

  show() { this.rootElement.classList.add('show'); this.rootElement.setAttribute('aria-hidden','false'); }
  hide() { this.rootElement.classList.remove('show'); this.rootElement.setAttribute('aria-hidden','true'); }
}
customElements.define('loading-indicator', LoadingIndicator);
