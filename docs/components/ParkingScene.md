# ParkingScene

Parking load. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { ParkingScene, type DomainProfile } from 'netaspid-ui-kit'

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
  <ParkingScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
