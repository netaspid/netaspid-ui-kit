# MeetLookup

Item lookup / Negotiating. `i` selects an object and its value.

```tsx
import { MeetLookup, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Meet",
  type: "slots",
  name: "Negotiating",
  ic: "users",
  names: ["Sphere","Hall 2","Cabinet 7"],
  stages: ["Available","In reserve","Booked"],
  measure: "Capacity",
  unit: "people.",
  base: 8,
  verb: "Book",
}

export const example = (
  <MeetLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
