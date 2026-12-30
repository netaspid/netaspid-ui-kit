# RepairThreshold

Threshold check / Repair of machinery. `vals.sum` sets the threshold for highlighting values.

```tsx
import { RepairThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <RepairThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
