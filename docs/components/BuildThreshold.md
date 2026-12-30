# BuildThreshold

Threshold check / Assembling systems. `vals.sum` sets the threshold for highlighting values.

```tsx
import { BuildThreshold, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Build",
  type: "watch",
  name: "Assembling systems",
  ic: "terminal",
  names: ["Tests","Linter","Assembly"],
  stages: ["Staffed","Signal","Verified"],
  measure: "Time",
  unit: "s",
  base: 192,
  verb: "Mark",
}

export const example = (
  <BuildThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
