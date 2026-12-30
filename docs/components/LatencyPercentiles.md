# LatencyPercentiles

Percentyls of delay. `onChange` reports the local control state.

```tsx
import { LatencyPercentiles } from 'netaspid-ui-kit'

export const example = (
  <LatencyPercentiles
    label={"API"}
    options={["p95","p99"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
