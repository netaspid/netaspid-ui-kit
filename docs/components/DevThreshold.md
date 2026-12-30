# DevThreshold

Threshold check / Development of software. `vals.sum` sets the threshold for highlighting values.

```tsx
import { DevThreshold, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Dev",
  type: "flow",
  name: "Development of software",
  ic: "code",
  names: ["Interface","Service","Tests"],
  stages: ["Plan","Development","Revue"],
  measure: "Assessment",
  unit: "h",
  base: 21,
  verb: "Move over",
}

export const example = (
  <DevThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
