# FieldThreshold

Threshold check / On-site service. `vals.sum` sets the threshold for highlighting values.

```tsx
import { FieldThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <FieldThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
