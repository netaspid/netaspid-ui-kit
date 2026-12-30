# FieldLookup

Item lookup / On-site service. `i` selects an object and its value.

```tsx
import { FieldLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <FieldLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
