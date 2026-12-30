# SalonRule

Selection rule / Salons and services. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { SalonRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Salon",
  type: "slots",
  name: "Salons and services",
  ic: "user",
  names: ["Haircut","Laying","Gone"],
  stages: ["New","Clarification","Recorded"],
  measure: "Sessions",
  unit: "min",
  base: 60,
  verb: "Write down",
}

export const example = (
  <SalonRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
