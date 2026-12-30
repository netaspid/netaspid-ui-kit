# ContractValueField

Baseline deviation / Contracts. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { ContractValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <ContractValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
