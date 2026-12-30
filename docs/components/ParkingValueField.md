# ParkingValueField

Baseline deviation / Parking. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { ParkingValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <ParkingValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
