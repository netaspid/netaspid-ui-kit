# GarageThreshold

Threshold check / Autoservice. `vals.sum` sets the threshold for highlighting values.

```tsx
import { GarageThreshold, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Garage",
  type: "slots",
  name: "Autoservice",
  ic: "maintenance",
  names: ["Box A","Box B","Lift"],
  stages: ["Available","Waiting","Busy"],
  measure: "Normal clock",
  unit: "h",
  base: 3,
  verb: "Designate",
}

export const example = (
  <GarageThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
