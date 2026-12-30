# PitchChanges

Change preview / Advertising agency. `x` marks a rejected change.

```tsx
import { PitchChanges, type DomainProfile } from 'netaspid-ui-kit'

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
  <PitchChanges
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
