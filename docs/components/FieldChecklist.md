# FieldChecklist

Completeness check / On-site service. `set` holds the indices of checked objects.

```tsx
import { FieldChecklist, type DomainProfile } from 'netaspid-ui-kit'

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
  <FieldChecklist
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
