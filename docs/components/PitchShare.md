# PitchShare

Metric breakdown / Advertising agency. `i` selects the object whose share appears as a percentage.

```tsx
import { PitchShare, type DomainProfile } from 'netaspid-ui-kit'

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
  <PitchShare
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
