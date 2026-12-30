# MiniMap

Canvas navigator. `onChange` reports the local control state.

```tsx
import { MiniMap } from 'netaspid-ui-kit'

export const example = (
  <MiniMap
    label={"Visible region"}
    options={["List A","List B","List C"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
