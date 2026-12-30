# FundScene

Distribution of contributions. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { FundScene, type DomainProfile } from 'netaspid-ui-kit'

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
  <FundScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
