# ContentStageMap

Transition matrix / Editorial. `i` selects the object and `k` selects the stage.

```tsx
import { ContentStageMap, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Content",
  type: "flow",
  name: "Editorial",
  ic: "book",
  names: ["Interview","Note","Longrid"],
  stages: ["Draft","Editing","Done"],
  measure: "Volume",
  unit: "wording",
  base: 820,
  verb: "Pass it on",
}

export const example = (
  <ContentStageMap
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
