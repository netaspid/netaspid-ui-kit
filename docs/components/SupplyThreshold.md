# SupplyThreshold

Threshold check / Procurement. `vals.sum` sets the threshold for highlighting values.

```tsx
import { SupplyThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <SupplyThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
