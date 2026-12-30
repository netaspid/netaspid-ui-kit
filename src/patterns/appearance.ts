import layout from '../assets/css/layout.css?inline'
import components from '../assets/css/components.css?inline'
import scenarios from '../assets/css/scenarios.css?inline'
import domains from '../assets/css/domains.css?inline'
import studio from '../assets/css/studio.css?inline'

const base = `
:host {
  display: block;
  width: 100%;
  min-width: 0;
  color: var(--ui-color-text);
  font-family: "IBM Plex Sans", Arial, sans-serif;
}
.kit {
  --bg: var(--ui-color-canvas);
  --paper: var(--ui-color-surface);
  --fg: var(--ui-color-text);
  --muted: var(--ui-color-muted);
  --dim: var(--ui-color-muted);
  --line: var(--ui-color-border);
  --soft: var(--ui-color-inset);
  --hi: var(--ui-color-accent);
  --hiText: var(--ui-color-link);
  --hiFaded: var(--ui-color-tint);
  --hiOn: var(--ui-color-on-accent);
  --r: var(--ui-radius-lg);
  --round: var(--ui-radius-lg);
  --corner: var(--ui-radius-sm);
  --s-elev: var(--ui-shadow-sm);
  --plex: "IBM Plex Sans", Arial, sans-serif;
  --mont: Montserrat, Arial, sans-serif;
  --mono: "SFMono-Regular", Consolas, monospace;
  color: var(--fg);
  font-size: 1rem;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.kit:is([data-theme=graphite], [data-theme=oled]) { color-scheme: dark; }
.kit .stage { min-height: 0; padding: 0; background: transparent; border: 0; }
.kit .stage.large { padding: 0; margin: 0; background: transparent; border: 0; }
.kit .stage.large .scene { max-width: min(100%, 500px); }
.kit .stage.large:is([data-kind=charts],[data-kind=templates],[data-id=DashboardGrid],[data-id=Enclosure],[data-id=SharedCursor]) .scene { max-width: min(100%, 760px); }
.kit .stage.large[data-kind=data] .scene { max-width: 100%; }
.kit .stage.large[data-kind=templates]:has(.screen3) .scene { max-width: min(100%, 980px); }
.kit .labRoot { width: 100%; }
.kit button:focus-visible, .kit a:focus-visible { outline: 2px solid var(--ui-color-focus); outline-offset: 2px; }
@media (pointer: coarse) {
  .kit :is(.uBtn,.bt3,.field3,.localD,.pickL) { min-width: 44px; min-height: 44px; }
}
@media (prefers-reduced-motion: reduce) {
  .kit *, .kit *::before, .kit *::after { animation: none !important; transition: none !important; }
}
`

export const appearanceCSS =
  [layout, components, scenarios, domains, studio]
    .join('\n')
    .replaceAll(':root', '.kit')
    .replaceAll('body[data-density', '.kit[data-density') + base
