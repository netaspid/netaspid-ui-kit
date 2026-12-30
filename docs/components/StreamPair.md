# StreamPair

Record comparison / Streaming. `i` and `k2` select the objects to compare.

```tsx
import { StreamPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <StreamPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
