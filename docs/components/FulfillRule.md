# FulfillRule

Selection rule / Warehouse and equipment. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { FulfillRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <FulfillRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
