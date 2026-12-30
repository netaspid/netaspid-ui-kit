# ExpenseRule

Selection rule / Advance reports. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { ExpenseRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <ExpenseRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
