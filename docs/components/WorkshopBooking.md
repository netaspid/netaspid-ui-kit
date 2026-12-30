# WorkshopBooking

Scheduled action / Production. `i` selects an object, `k` selects a time slot and `x` marks booking.

```tsx
import { WorkshopBooking, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Workshop",
  type: "flow",
  name: "Production",
  ic: "factory",
  names: ["Node A","Corps","Section 9"],
  stages: ["Assembly","Monitoring","Release"],
  measure: "Release",
  unit: "pcs.",
  base: 64,
  verb: "Move forward",
}

export const example = (
  <WorkshopBooking
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
