# MeetRule

Selection rule / Negotiating. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { MeetRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <MeetRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
