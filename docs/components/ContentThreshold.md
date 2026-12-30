# ContentThreshold

Threshold check / Editorial. `vals.sum` sets the threshold for highlighting values.

```tsx
import { ContentThreshold, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Content",
  type: "flow",
  name: "Editorial",
  ic: "book",
  names: ["Interview","Note","Longrid"],
  stages: ["Draft","Editing","Done"],
  measure: "Volume",
  unit: "wording",
  base: 820,
  verb: "Pass it on",
}

export const example = (
  <ContentThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
