# SupplyRule

Selection rule / Procurement. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { SupplyRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <SupplyRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
