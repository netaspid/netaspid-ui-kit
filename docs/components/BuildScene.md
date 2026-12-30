# BuildScene

Assembly time. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { BuildScene, type DomainProfile } from 'netaspid-ui-kit'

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
  <BuildScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
