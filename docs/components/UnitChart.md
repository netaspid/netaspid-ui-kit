# UnitChart

A piece diagram. `i` selects the period.

```tsx
import { UnitChart } from 'netaspid-ui-kit'

export const example = (
  <UnitChart
    label={"Subscriptions"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
