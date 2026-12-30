# SolarScene

Analysis of output. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { SolarScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Solar",
  type: "watch",
  name: "Solar power",
  ic: "solar",
  names: ["North","East","West"],
  stages: ["Norma","Signal","Verified"],
  measure: "Power",
  unit: "kW",
  base: 58,
  verb: "Mark",
}

export const example = (
  <SolarScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
