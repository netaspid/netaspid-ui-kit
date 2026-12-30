# FulfillThreshold

Threshold check / Warehouse and equipment. `vals.sum` sets the threshold for highlighting values.

```tsx
import { FulfillThreshold, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Fulfill",
  type: "delivery",
  name: "Warehouse and equipment",
  ic: "warehouse",
  names: ["Party 2","Set 8","Corn 03"],
  stages: ["Selection","Assembly","Shipping"],
  measure: "Residue",
  unit: "pcs.",
  base: 46,
  verb: "Process it",
}

export const example = (
  <FulfillThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
