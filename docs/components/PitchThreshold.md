# PitchThreshold

Threshold check / Advertising agency. `vals.sum` sets the threshold for highlighting values.

```tsx
import { PitchThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <PitchThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
