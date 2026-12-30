# StreamStageMap

Transition matrix / Streaming. `i` selects the object and `k` selects the stage.

```tsx
import { StreamStageMap, type DomainProfile } from 'netaspid-ui-kit'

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
  <StreamStageMap
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
