# WaterProjection

Period forecast / Water supply. `q` sets the number of periods used to calculate the forecast.

```tsx
import { WaterProjection, type DomainProfile } from 'netaspid-ui-kit'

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
  <WaterProjection
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
