# SolarMetric

Period indicator / Solar power. `i` selects the object and `k` selects the period.

```tsx
import { SolarMetric, type DomainProfile } from 'netaspid-ui-kit'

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
  <SolarMetric
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
