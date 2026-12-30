# ParkingBatch

Batch operation / Parking. `set` lists the selected indices and `x` confirms the operation.

```tsx
import { ParkingBatch, type DomainProfile } from 'netaspid-ui-kit'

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
  <ParkingBatch
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
