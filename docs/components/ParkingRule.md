# ParkingRule

Selection rule / Parking. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { ParkingRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Parking",
  type: "watch",
  name: "Parking",
  ic: "parking",
  names: ["Floor 1","Section 3","Street"],
  stages: ["Available","Attention","Verified"],
  measure: "Places",
  unit: "pcs.",
  base: 87,
  verb: "Accept",
}

export const example = (
  <ParkingRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
