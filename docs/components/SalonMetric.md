# SalonMetric

Period indicator / Salons and services. `i` selects the object and `k` selects the period.

```tsx
import { SalonMetric, type DomainProfile } from 'netaspid-ui-kit'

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
  <SalonMetric
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
