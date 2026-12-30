# SupplyStageMap

Transition matrix / Procurement. `i` selects the object and `k` selects the stage.

```tsx
import { SupplyStageMap, type DomainProfile } from 'netaspid-ui-kit'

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
  <SupplyStageMap
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
