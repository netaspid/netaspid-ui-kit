# WorkshopPair

Record comparison / Production. `i` and `k2` select the objects to compare.

```tsx
import { WorkshopPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <WorkshopPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
