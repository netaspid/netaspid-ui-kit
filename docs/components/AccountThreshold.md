# AccountThreshold

Threshold check / Banking. `vals.sum` sets the threshold for highlighting values.

```tsx
import { AccountThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <AccountThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
