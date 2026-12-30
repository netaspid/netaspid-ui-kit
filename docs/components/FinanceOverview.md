# FinanceOverview

Financial review. `vals` holds the current input values.

```tsx
import { FinanceOverview } from 'netaspid-ui-kit'

export const example = (
  <FinanceOverview
    label={"Expenses"}
    options={["Product","Office","Techniques"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
