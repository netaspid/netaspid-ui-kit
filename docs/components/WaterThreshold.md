# WaterThreshold

Threshold check / Water supply. `vals.sum` sets the threshold for highlighting values.

```tsx
import { WaterThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <WaterThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
