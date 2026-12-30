# FundRule

Selection rule / Charity. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { FundRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <FundRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
