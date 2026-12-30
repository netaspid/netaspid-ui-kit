# ExpenseThreshold

Threshold check / Advance reports. `vals.sum` sets the threshold for highlighting values.

```tsx
import { ExpenseThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <ExpenseThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
