# VenueThreshold

Threshold check / Tickets and events. `vals.sum` sets the threshold for highlighting values.

```tsx
import { VenueThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <VenueThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
