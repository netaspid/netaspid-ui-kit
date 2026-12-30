# SalonThreshold

Threshold check / Salons and services. `vals.sum` sets the threshold for highlighting values.

```tsx
import { SalonThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <SalonThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
