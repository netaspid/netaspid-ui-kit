# PitchLookup

Item lookup / Advertising agency. `i` selects an object and its value.

```tsx
import { PitchLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <PitchLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
