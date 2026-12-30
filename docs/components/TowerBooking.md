# TowerBooking

Scheduled action / Telecom. `i` selects an object, `k` selects a time slot and `x` marks booking.

```tsx
import { TowerBooking, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Tower",
  type: "watch",
  name: "Telecom",
  ic: "signal",
  names: ["Point 8","Sector A","Sector B"],
  stages: ["Norma","Signal","Verified"],
  measure: "Delay",
  unit: "ms",
  base: 30,
  verb: "Accept",
}

export const example = (
  <TowerBooking
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
