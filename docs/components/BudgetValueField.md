# BudgetValueField

Baseline deviation / Budget planning. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { BudgetValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <BudgetValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
