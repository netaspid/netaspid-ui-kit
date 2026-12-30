# ContractThreshold

Threshold check / Contracts. `vals.sum` sets the threshold for highlighting values.

```tsx
import { ContractThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <ContractThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
