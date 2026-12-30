# StreamRule

Selection rule / Streaming. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { StreamRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <StreamRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
