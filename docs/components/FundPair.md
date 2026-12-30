# FundPair

Record comparison / Charity. `i` and `k2` select the objects to compare.

```tsx
import { FundPair, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Fund",
  type: "quota",
  name: "Charity",
  ic: "heart",
  names: ["Fund 1","Equipment","Training"],
  stages: ["Collection","Request","Fixed"],
  measure: "Contributions",
  unit: "k ₽",
  base: 320,
  verb: "Distribute",
}

export const example = (
  <FundPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
