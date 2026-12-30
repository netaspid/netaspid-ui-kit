# BudgetPair

Record comparison / Budget planning. `i` and `k2` select the objects to compare.

```tsx
import { BudgetPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <BudgetPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
