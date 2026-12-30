# FundValueField

Baseline deviation / Charity. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { FundValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <FundValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
