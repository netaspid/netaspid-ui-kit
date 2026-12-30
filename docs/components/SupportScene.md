# SupportScene

Routing of circulation. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { SupportScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Support",
  type: "flow",
  name: "Support",
  ic: "headset",
  names: ["Access","Report","Interface"],
  stages: ["Request","Answer","Closed"],
  measure: "Waiting",
  unit: "min",
  base: 16,
  verb: "Pass it on",
}

export const example = (
  <SupportScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
