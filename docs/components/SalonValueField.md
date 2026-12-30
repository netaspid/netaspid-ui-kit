# SalonValueField

Baseline deviation / Salons and services. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { SalonValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <SalonValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
