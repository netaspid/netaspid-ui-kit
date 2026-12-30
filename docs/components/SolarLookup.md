# SolarLookup

Item lookup / Solar power. `i` selects an object and its value.

```tsx
import { SolarLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <SolarLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
