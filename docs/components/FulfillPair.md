# FulfillPair

Record comparison / Warehouse and equipment. `i` and `k2` select the objects to compare.

```tsx
import { FulfillPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <FulfillPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
