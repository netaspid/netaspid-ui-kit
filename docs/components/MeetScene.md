# MeetScene

Armour for negotiation. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { MeetScene, type DomainProfile } from 'netaspid-ui-kit'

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
  <MeetScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
