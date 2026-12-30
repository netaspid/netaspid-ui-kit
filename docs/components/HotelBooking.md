# HotelBooking

Scheduled action / Hotels. `i` selects an object, `k` selects a time slot and `x` marks booking.

```tsx
import { HotelBooking, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Hotel",
  type: "slots",
  name: "Hotels",
  ic: "bed",
  names: ["Number 12","Suite 3","Studio 8"],
  stages: ["Preparing","Verified","Settlement"],
  measure: "Tariff",
  unit: "₽",
  base: 5400,
  verb: "Schedule a ride",
}

export const example = (
  <HotelBooking
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
