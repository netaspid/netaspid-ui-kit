# FulfillTransfer

Ownership transfer / Warehouse and equipment. `x` marks transfer to the next owner.

```tsx
import { FulfillTransfer, type DomainProfile } from 'netaspid-ui-kit'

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
  <FulfillTransfer
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
