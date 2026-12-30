# VenuePair

Record comparison / Tickets and events. `i` and `k2` select the objects to compare.

```tsx
import { VenuePair, type DomainProfile } from 'netaspid-ui-kit'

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
  <VenuePair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
