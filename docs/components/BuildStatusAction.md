# BuildStatusAction

Status action / Assembling systems. `i` selects the object. `x` marks completion.

```tsx
import { BuildStatusAction, type DomainProfile } from 'netaspid-ui-kit'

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
  <BuildStatusAction
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
