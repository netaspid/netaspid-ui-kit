# SlopeChart

Changing positions. `i` selects the period.

```tsx
import { SlopeChart } from 'netaspid-ui-kit'

export const example = (
  <SlopeChart
    label={"Quarters"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
