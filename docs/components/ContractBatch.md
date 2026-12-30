# ContractBatch

Batch operation / Contracts. `set` lists the selected indices and `x` confirms the operation.

```tsx
import { ContractBatch, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Contract",
  type: "review",
  name: "Contracts",
  ic: "sign",
  names: ["Rentals","Order","Delivery"],
  stages: ["Project","Bridging","Accepted"],
  measure: "Volume",
  unit: "strap.",
  base: 18,
  verb: "Agree",
}

export const example = (
  <ContractBatch
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
