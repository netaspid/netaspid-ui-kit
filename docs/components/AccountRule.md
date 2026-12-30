# AccountRule

Selection rule / Banking. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { AccountRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Account",
  type: "quota",
  name: "Banking",
  ic: "card",
  names: ["Expenses","Purchases","Services"],
  stages: ["Request","Review","Completed"],
  measure: "Limit",
  unit: "k ₽",
  base: 60,
  verb: "Apply",
}

export const example = (
  <AccountRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
