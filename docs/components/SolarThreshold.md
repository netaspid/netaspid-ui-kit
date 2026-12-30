# SolarThreshold

Threshold check / Solar power. `vals.sum` sets the threshold for highlighting values.

```tsx
import { SolarThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <SolarThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
