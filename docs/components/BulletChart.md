# BulletChart

Plan and fact. `i` selects the period.

```tsx
import { BulletChart } from 'netaspid-ui-kit'

export const example = (
  <BulletChart
    label={"Volume of work"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
