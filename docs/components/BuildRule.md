# BuildRule

Selection rule / Assembling systems. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { BuildRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <BuildRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
