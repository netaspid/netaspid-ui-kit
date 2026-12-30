# CloudStageMap

Transition matrix / Cloud resources. `i` selects the object and `k` selects the stage.

```tsx
import { CloudStageMap, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Cloud",
  type: "quota",
  name: "Cloud resources",
  ic: "cloud",
  names: ["Analytics","API","Archive"],
  stages: ["Plan","Booking","Appointed"],
  measure: "Memory",
  unit: "GB",
  base: 128,
  verb: "Highlight",
}

export const example = (
  <CloudStageMap
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
