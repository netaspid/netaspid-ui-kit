# WaterLookup

Item lookup / Water supply. `i` selects an object and its value.

```tsx
import { WaterLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <WaterLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
