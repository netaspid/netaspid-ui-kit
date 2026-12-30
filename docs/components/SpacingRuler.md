# SpacingRuler

Detachment between blocks. `onChange` reports the local control state.

```tsx
import { SpacingRuler } from 'netaspid-ui-kit'

export const example = (
  <SpacingRuler
    options={["4","8","16","24","32"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
