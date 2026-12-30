# WorkshopRelation

Related item / Production. `i` selects the current link.

```tsx
import { WorkshopRelation, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Workshop",
  type: "flow",
  name: "Production",
  ic: "factory",
  names: ["Node A","Corps","Section 9"],
  stages: ["Assembly","Monitoring","Release"],
  measure: "Release",
  unit: "pcs.",
  base: 64,
  verb: "Move forward",
}

export const example = (
  <WorkshopRelation
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
