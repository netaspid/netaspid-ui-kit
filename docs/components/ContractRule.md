# ContractRule

Selection rule / Contracts. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { ContractRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <ContractRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
