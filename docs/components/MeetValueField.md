# MeetValueField

Baseline deviation / Negotiating. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { MeetValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <MeetValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
