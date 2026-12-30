# GarageRule

Selection rule / Autoservice. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { GarageRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <GarageRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
