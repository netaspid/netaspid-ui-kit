# BuildStageMap

Transition matrix / Assembling systems. `i` selects the object and `k` selects the stage.

```tsx
import { BuildStageMap, type DomainProfile } from 'netaspid-ui-kit'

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
  <BuildStageMap
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
