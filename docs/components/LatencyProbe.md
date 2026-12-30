# LatencyProbe

Delayed sample. `onChange` reports the local control state.

```tsx
import { LatencyProbe } from 'netaspid-ui-kit'

export const example = (
  <LatencyProbe
    label={"Delay"}
    options={["14","ms"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
