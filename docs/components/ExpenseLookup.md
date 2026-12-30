# ExpenseLookup

Item lookup / Advance reports. `i` selects an object and its value.

```tsx
import { ExpenseLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <ExpenseLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
