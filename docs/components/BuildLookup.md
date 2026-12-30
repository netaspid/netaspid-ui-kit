# BuildLookup

Item lookup / Assembling systems. `i` selects an object and its value.

```tsx
import { BuildLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <BuildLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
