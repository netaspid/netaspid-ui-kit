# StreamLookup

Item lookup / Streaming. `i` selects an object and its value.

```tsx
import { StreamLookup, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Stream",
  type: "watch",
  name: "Streaming",
  ic: "broadcast",
  names: ["Ether","Webinar","Lecture"],
  stages: ["Ether","Signal","Verified"],
  measure: "Audience",
  unit: "people.",
  base: 2170,
  verb: "Accept",
}

export const example = (
  <StreamLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
