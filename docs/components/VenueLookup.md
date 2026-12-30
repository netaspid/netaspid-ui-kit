# VenueLookup

Item lookup / Tickets and events. `i` selects an object and its value.

```tsx
import { VenueLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <VenueLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
