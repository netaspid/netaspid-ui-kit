# SnapGrid

Grid binding. `onChange` reports the local control state.

```tsx
import { SnapGrid } from 'netaspid-ui-kit'

export const example = (
  <SnapGrid
    label={"Cell"}
    options={["snap-layout"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
