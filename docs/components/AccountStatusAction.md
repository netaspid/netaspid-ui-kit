# AccountStatusAction

Status action / Banking. `i` selects the object. `x` marks completion.

```tsx
import { AccountStatusAction, type DomainProfile } from 'netaspid-ui-kit'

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
  <AccountStatusAction
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
