# FieldPair

Record comparison / On-site service. `i` and `k2` select the objects to compare.

```tsx
import { FieldPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <FieldPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
