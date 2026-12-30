# MeetThreshold

Threshold check / Negotiating. `vals.sum` sets the threshold for highlighting values.

```tsx
import { MeetThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <MeetThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
