# ContractPair

Record comparison / Contracts. `i` and `k2` select the objects to compare.

```tsx
import { ContractPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <ContractPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
