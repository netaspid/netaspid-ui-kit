# SolarValueField

Baseline deviation / Solar power. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { SolarValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <SolarValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
