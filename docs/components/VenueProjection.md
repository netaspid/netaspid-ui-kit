# VenueProjection

Period forecast / Tickets and events. `q` sets the number of periods used to calculate the forecast.

```tsx
import { VenueProjection, type DomainProfile } from 'netaspid-ui-kit'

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
  <VenueProjection
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
