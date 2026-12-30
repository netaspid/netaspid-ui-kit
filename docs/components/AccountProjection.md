# AccountProjection

Period forecast / Banking. `q` sets the number of periods used to calculate the forecast.

```tsx
import { AccountProjection, type DomainProfile } from 'netaspid-ui-kit'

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
  <AccountProjection
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
