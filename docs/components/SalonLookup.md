# SalonLookup

Item lookup / Salons and services. `i` selects an object and its value.

```tsx
import { SalonLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <SalonLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
