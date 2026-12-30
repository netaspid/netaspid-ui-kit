# BuildPair

Record comparison / Assembling systems. `i` and `k2` select the objects to compare.

```tsx
import { BuildPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <BuildPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
