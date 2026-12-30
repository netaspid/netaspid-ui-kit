# ParkingSelectionTotal

Selection total / Parking. `set` lists the objects included in the total.

```tsx
import { ParkingSelectionTotal, type DomainProfile } from 'netaspid-ui-kit'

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
  <ParkingSelectionTotal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
