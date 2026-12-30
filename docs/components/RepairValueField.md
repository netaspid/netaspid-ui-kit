# RepairValueField

Baseline deviation / Repair of machinery. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { RepairValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <RepairValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
