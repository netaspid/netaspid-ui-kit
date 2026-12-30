# ExpenseSelectionTotal

Selection total / Advance reports. `set` lists the objects included in the total.

```tsx
import { ExpenseSelectionTotal, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Expense",
  type: "review",
  name: "Advance reports",
  ic: "receipt",
  names: ["Passage","Hotel","Training"],
  stages: ["Filed","Bridging","Accepted"],
  measure: "Expenditure",
  unit: "₽",
  base: 8600,
  verb: "Accept",
}

export const example = (
  <ExpenseSelectionTotal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
