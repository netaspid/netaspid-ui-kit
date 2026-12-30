# DevPair

Record comparison / Development of software. `i` and `k2` select the objects to compare.

```tsx
import { DevPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <DevPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
