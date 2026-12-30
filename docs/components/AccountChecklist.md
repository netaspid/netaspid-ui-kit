# AccountChecklist

Completeness check / Banking. `set` holds the indices of checked objects.

```tsx
import { AccountChecklist, type DomainProfile } from 'netaspid-ui-kit'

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
  <AccountChecklist
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
