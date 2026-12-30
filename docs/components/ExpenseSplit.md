# ExpenseSplit

Breakdown of expenditures. `onChange` reports the local control state.

```tsx
import { ExpenseSplit } from 'netaspid-ui-kit'

export const example = (
  <ExpenseSplit
    label={"Estimates"}
    options={["Team","Techniques","Logistics"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
