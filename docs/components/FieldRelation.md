# FieldRelation

Related item / On-site service. `i` selects the current link.

```tsx
import { FieldRelation, type DomainProfile } from 'netaspid-ui-kit'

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
  <FieldRelation
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
