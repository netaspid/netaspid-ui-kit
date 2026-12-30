# GridScene

Peak load analysis. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { GridScene, type DomainProfile } from 'netaspid-ui-kit'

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
  <GridScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
