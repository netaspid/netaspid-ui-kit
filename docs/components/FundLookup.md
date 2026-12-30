# FundLookup

Item lookup / Charity. `i` selects an object and its value.

```tsx
import { FundLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <FundLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
