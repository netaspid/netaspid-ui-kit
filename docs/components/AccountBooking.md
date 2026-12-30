# AccountBooking

Scheduled action / Banking. Pass the banking profile. `onChange` reports the selected object in `i`, time slot in `k` and booking status in `x`.

```tsx
import { AccountBooking, type DomainProfile } from 'netaspid-ui-kit'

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
  <AccountBooking
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
