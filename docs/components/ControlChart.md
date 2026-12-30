# ControlChart

Borders of control. `i` selects the period.

```tsx
import { ControlChart } from 'netaspid-ui-kit'

export const example = (
  <ControlChart
    label={"Precision"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
