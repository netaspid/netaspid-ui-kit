# StreamThreshold

Threshold check / Streaming. `vals.sum` sets the threshold for highlighting values.

```tsx
import { StreamThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <StreamThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
