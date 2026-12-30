# SprintThreshold

Threshold check / Team resources. `vals.sum` sets the threshold for highlighting values.

```tsx
import { SprintThreshold, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Sprint",
  type: "quota",
  name: "Team resources",
  ic: "board",
  names: ["Service","Portal","Terminal"],
  stages: ["Plan","Assessment","Taken"],
  measure: "Reserve",
  unit: "h",
  base: 72,
  verb: "Highlight",
}

export const example = (
  <SprintThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
