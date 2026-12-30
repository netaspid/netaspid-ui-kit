# AccountValueField

Baseline deviation / Banking. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { AccountValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <AccountValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
