# SurfaceLayer

Surface layer. `onChange` reports the local control state.

```tsx
import { SurfaceLayer } from 'netaspid-ui-kit'

export const example = (
  <SurfaceLayer
    label={"Height"}
    options={["0","1","2","3"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
