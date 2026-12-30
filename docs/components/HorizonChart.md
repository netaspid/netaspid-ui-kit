# HorizonChart

Layer graph. `i` selects the period.

```tsx
import { HorizonChart } from 'netaspid-ui-kit'

export const example = (
  <HorizonChart
    label={"Traffic"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
