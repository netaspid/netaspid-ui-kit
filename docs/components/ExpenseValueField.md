# ExpenseValueField

Baseline deviation / Advance reports. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { ExpenseValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <ExpenseValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
