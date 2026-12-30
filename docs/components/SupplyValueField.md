# SupplyValueField

Baseline deviation / Procurement. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { SupplyValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <SupplyValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
