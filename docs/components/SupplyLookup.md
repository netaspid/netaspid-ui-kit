# SupplyLookup

Item lookup / Procurement. `i` selects an object and its value.

```tsx
import { SupplyLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <SupplyLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
