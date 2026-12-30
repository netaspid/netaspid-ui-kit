# RailOwner

Assignee selection / The railway. `person` identifies the assignee. `x` confirms assignment.

```tsx
import { RailOwner, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Rail",
  type: "delivery",
  name: "The railway",
  ic: "rail",
  names: ["Composition 36","Wagon 12","Wagon 34"],
  stages: ["Depot","Distillation","Station"],
  measure: "Pathway",
  unit: "km",
  base: 410,
  verb: "Move forward",
}

export const example = (
  <RailOwner
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
