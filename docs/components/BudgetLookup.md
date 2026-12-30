# BudgetLookup

Item lookup / Budget planning. `i` selects an object and its value.

```tsx
import { BudgetLookup, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Budget",
  type: "quota",
  name: "Budget planning",
  ic: "wallet",
  names: ["Marketing","Development","Reserve"],
  stages: ["Plan","Reserve","Highlighted"],
  measure: "Expenditure",
  unit: "k ₽",
  base: 360,
  verb: "Highlight",
}

export const example = (
  <BudgetLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
