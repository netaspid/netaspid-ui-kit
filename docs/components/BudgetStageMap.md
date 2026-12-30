# BudgetStageMap

Transition matrix / Budget planning. `i` selects the object and `k` selects the stage.

```tsx
import { BudgetStageMap, type DomainProfile } from 'netaspid-ui-kit'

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
  <BudgetStageMap
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
