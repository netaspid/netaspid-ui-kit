# ParkingPair

Record comparison / Parking. `i` and `k2` select the objects to compare.

```tsx
import { ParkingPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <ParkingPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
