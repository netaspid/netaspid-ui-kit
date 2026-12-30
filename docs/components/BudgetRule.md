# BudgetRule

Selection rule / Budget planning. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { BudgetRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <BudgetRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
