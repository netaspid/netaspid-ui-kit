# GridRule

Selection rule / The power grid. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { GridRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Grid",
  type: "watch",
  name: "The power grid",
  ic: "energy",
  names: ["Section A","Line 8","Block 4"],
  stages: ["Staffed","Signal","Verified"],
  measure: "Load",
  unit: "kW",
  base: 146,
  verb: "Mark",
}

export const example = (
  <GridRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
