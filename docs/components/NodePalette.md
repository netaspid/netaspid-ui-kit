# NodePalette

Palette of knots. `onChange` reports the local control state.

```tsx
import { NodePalette } from 'netaspid-ui-kit'

export const example = (
  <NodePalette
    label={"Add"}
    options={["play","split","filter","stop"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
