# ParkingSignal

Analytics dashboard / Parking. `i` selects the object and `k` selects the chart mode.

```tsx
import { ParkingSignal, type DomainProfile } from 'netaspid-ui-kit'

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
  <ParkingSignal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
