# AgroRule

Selection rule / Greenhouses. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { AgroRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <AgroRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
