# VenueBooking

Scheduled action / Tickets and events. `i` selects an object, `k` selects a time slot and `x` marks booking.

```tsx
import { VenueBooking, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Venue",
  type: "slots",
  name: "Tickets and events",
  ic: "ticket",
  names: ["Showdown","Lecture","Concert"],
  stages: ["For sale","Basket","Booking"],
  measure: "Price",
  unit: "₽",
  base: 1700,
  verb: "Take a seat",
}

export const example = (
  <VenueBooking
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
