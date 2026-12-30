# GridLookup

Item lookup / The power grid. `i` selects an object and its value.

```tsx
import { GridLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <GridLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
