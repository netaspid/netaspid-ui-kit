# PitchRule

Selection rule / Advertising agency. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { PitchRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Pitch",
  type: "review",
  name: "Advertising agency",
  ic: "landing",
  names: ["Campaign","Creative","Announcement"],
  stages: ["Idea","Customer","Done"],
  measure: "Coverage",
  unit: "k.",
  base: 48,
  verb: "Accept",
}

export const example = (
  <PitchRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
