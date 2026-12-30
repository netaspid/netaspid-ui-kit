# ShadowSample

Depth of shadow. `onChange` reports the local control state.

```tsx
import { ShadowSample } from 'netaspid-ui-kit'

export const example = (
  <ShadowSample
    label={"Height"}
    options={["0","1","2","3"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
