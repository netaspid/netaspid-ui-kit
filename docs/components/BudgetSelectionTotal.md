# BudgetSelectionTotal

Selection total / Budget planning. `set` lists the objects included in the total.

```tsx
import { BudgetSelectionTotal, type DomainProfile } from 'netaspid-ui-kit'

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
  <BudgetSelectionTotal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
