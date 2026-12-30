# VenueValueField

Baseline deviation / Tickets and events. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { VenueValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <VenueValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
