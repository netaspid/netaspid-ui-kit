# GridSelectionTotal

Selection total / The power grid. `set` lists the objects included in the total.

```tsx
import { GridSelectionTotal, type DomainProfile } from 'netaspid-ui-kit'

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
  <GridSelectionTotal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
