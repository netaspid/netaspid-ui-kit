# ExpensePair

Record comparison / Advance reports. `i` and `k2` select the objects to compare.

```tsx
import { ExpensePair, type DomainProfile } from 'netaspid-ui-kit'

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
  <ExpensePair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
