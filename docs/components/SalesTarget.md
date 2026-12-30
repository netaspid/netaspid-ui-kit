# SalesTarget

Sales quota. `vals` holds the current input values.

```tsx
import { SalesTarget } from 'netaspid-ui-kit'

export const example = (
  <SalesTarget
    label={"Implementation"}
    options={["82","%"]}
    onChange={state => console.log(state)}
  />
)
```
