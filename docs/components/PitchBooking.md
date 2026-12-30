# PitchBooking

Scheduled action / Advertising agency. `i` selects an object, `k` selects a time slot and `x` marks booking.

```tsx
import { PitchBooking, type DomainProfile } from 'netaspid-ui-kit'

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
  <PitchBooking
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
