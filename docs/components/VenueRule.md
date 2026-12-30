# VenueRule

Selection rule / Tickets and events. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { VenueRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <VenueRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
