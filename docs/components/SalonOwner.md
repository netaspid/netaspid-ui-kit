# SalonOwner

Assignee selection / Salons and services. `person` identifies the assignee. `x` confirms assignment.

```tsx
import { SalonOwner, type DomainProfile } from 'netaspid-ui-kit'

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
  <SalonOwner
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
