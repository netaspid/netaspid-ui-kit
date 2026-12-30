# WorkshopLookup

Item lookup / Production. `i` selects an object and its value.

```tsx
import { WorkshopLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <WorkshopLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
