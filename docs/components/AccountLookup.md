# AccountLookup

Item lookup / Banking. `i` selects an object and its value.

```tsx
import { AccountLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <AccountLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
