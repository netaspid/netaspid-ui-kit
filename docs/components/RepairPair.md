# RepairPair

Record comparison / Repair of machinery. `i` and `k2` select the objects to compare.

```tsx
import { RepairPair, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Repair",
  type: "flow",
  name: "Repair of machinery",
  ic: "maintenance",
  names: ["Laptop","Tablet","Monitor"],
  stages: ["Examination","Repairs","Pickup"],
  measure: "Labour costs",
  unit: "h",
  base: 4,
  verb: "Pass it on",
}

export const example = (
  <RepairPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
