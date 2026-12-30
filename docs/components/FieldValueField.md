# FieldValueField

Baseline deviation / On-site service. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { FieldValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <FieldValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
