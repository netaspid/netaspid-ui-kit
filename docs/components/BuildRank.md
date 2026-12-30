# BuildRank

Ranking / Assembling systems. `x` toggles the sort direction.

```tsx
import { BuildRank, type DomainProfile } from 'netaspid-ui-kit'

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
  <BuildRank
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
