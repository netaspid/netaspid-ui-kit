# AgroThreshold

Threshold check / Greenhouses. `vals.sum` sets the threshold for highlighting values.

```tsx
import { AgroThreshold, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Agro",
  type: "watch",
  name: "Greenhouses",
  ic: "humidity",
  names: ["Block 1","Sector A","Section 3"],
  stages: ["Norma","Attention","Verified"],
  measure: "Humidity",
  unit: "%",
  base: 52,
  verb: "Accept",
}

export const example = (
  <AgroThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
