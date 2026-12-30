# ParetoChart

Accumulative share. `i` selects the period.

```tsx
import { ParetoChart } from 'netaspid-ui-kit'

export const example = (
  <ParetoChart
    label={"Causes"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
