# PanelDock

Panel dock. `onChange` reports the local control state.

```tsx
import { PanelDock } from 'netaspid-ui-kit'

export const example = (
  <PanelDock
    label={"Tools"}
    options={["layers","palette","code","settings"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
