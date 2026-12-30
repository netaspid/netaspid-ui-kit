# FilterCondition

The numerical filter rule. `vals` holds the current input values.

```tsx
import { FilterCondition } from 'netaspid-ui-kit'

export const example = (
  <FilterCondition
    options={["Budget","Readiness","Deadline"]}
    onChange={state => console.log(state)}
  />
)
```
