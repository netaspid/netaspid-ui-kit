# BumpChart

Change in rating. `i` selects the period.

```tsx
import { BumpChart } from 'netaspid-ui-kit'

export const example = (
  <BumpChart
    label={"Leaders"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
