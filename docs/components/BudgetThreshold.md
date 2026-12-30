# BudgetThreshold

Threshold check / Budget planning. `vals.sum` sets the threshold for highlighting values.

```tsx
import { BudgetThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <BudgetThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
