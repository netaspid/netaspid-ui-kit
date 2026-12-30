# SupplySelectionTotal

Selection total / Procurement. `set` lists the objects included in the total.

```tsx
import { SupplySelectionTotal, type DomainProfile } from 'netaspid-ui-kit'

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
  <SupplySelectionTotal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
