# WorkshopRule

Selection rule / Production. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { WorkshopRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <WorkshopRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
