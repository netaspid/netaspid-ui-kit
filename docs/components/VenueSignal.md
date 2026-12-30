# VenueSignal

Analytics dashboard / Tickets and events. `i` selects the object and `k` selects the chart mode.

```tsx
import { VenueSignal, type DomainProfile } from 'netaspid-ui-kit'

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
  <VenueSignal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
