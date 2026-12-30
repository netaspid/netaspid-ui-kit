# SolarPair

Record comparison / Solar power. `i` and `k2` select the objects to compare.

```tsx
import { SolarPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <SolarPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
