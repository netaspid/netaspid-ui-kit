# TimeBudget

Budget time. `vals` holds the current input values.

```tsx
import { TimeBudget } from 'netaspid-ui-kit'

export const example = (
  <TimeBudget
    label={"Week"}
    options={["32","h"]}
    onChange={state => console.log(state)}
  />
)
```
