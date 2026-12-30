# SupplyPair

Record comparison / Procurement. `i` and `k2` select the objects to compare.

```tsx
import { SupplyPair, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Supply",
  type: "quota",
  name: "Procurement",
  ic: "cart",
  names: ["Paper","Cardboard","Tape"],
  stages: ["Calculation","Request","Ordered"],
  measure: "Volume",
  unit: "pop.",
  base: 140,
  verb: "Order",
}

export const example = (
  <SupplyPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
