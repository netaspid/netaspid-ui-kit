# StreamValueField

Baseline deviation / Streaming. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { StreamValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <StreamValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
