# PitchValueField

Baseline deviation / Advertising agency. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { PitchValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <PitchValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
