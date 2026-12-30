# DevRule

Selection rule / Development of software. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { DevRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <DevRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
