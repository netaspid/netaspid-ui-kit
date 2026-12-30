# ParkingLookup

Item lookup / Parking. `i` selects an object and its value.

```tsx
import { ParkingLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <ParkingLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
