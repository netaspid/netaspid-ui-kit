# GarageOwner

Assignee selection / Autoservice. `person` identifies the assignee. `x` confirms assignment.

```tsx
import { GarageOwner, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Garage",
  type: "slots",
  name: "Autoservice",
  ic: "maintenance",
  names: ["Box A","Box B","Lift"],
  stages: ["Available","Waiting","Busy"],
  measure: "Normal clock",
  unit: "h",
  base: 3,
  verb: "Designate",
}

export const example = (
  <GarageOwner
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
