# DevLookup

Item lookup / Development of software. `i` selects an object and its value.

```tsx
import { DevLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <DevLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
