# SalonStageMap

Transition matrix / Salons and services. `i` selects the object and `k` selects the stage.

```tsx
import { SalonStageMap, type DomainProfile } from 'netaspid-ui-kit'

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
  <SalonStageMap
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
