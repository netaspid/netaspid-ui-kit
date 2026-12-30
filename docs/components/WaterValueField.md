# WaterValueField

Baseline deviation / Water supply. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { WaterValueField, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Water",
  type: "watch",
  name: "Water supply",
  ic: "water",
  names: ["Entering 1","Section 2","Entering 3"],
  stages: ["Norma","Signal","Verified"],
  measure: "Expenditure",
  unit: "m³/h",
  base: 27,
  verb: "Mark",
}

export const example = (
  <WaterValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
