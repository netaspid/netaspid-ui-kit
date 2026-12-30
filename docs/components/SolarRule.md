# SolarRule

Selection rule / Solar power. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { SolarRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <SolarRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
