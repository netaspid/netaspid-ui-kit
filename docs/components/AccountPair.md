# AccountPair

Record comparison / Banking. `i` and `k2` select the objects to compare.

```tsx
import { AccountPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <AccountPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
