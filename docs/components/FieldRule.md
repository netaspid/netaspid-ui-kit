# FieldRule

Selection rule / On-site service. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { FieldRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Field",
  type: "delivery",
  name: "On-site service",
  ic: "map",
  names: ["Examination","Mounting","Bridging"],
  stages: ["Office","Departure","Object"],
  measure: "Distance",
  unit: "km",
  base: 26,
  verb: "Direct",
}

export const example = (
  <FieldRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
