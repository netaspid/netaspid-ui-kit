# MediaScene

Showing plan. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { MediaScene, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Media",
  type: "quota",
  name: "Media planning",
  ic: "broadcast",
  names: ["Video","Articles","Audio"],
  stages: ["Draft","Reserve","In the plan"],
  measure: "Shows",
  unit: "k.",
  base: 48,
  verb: "Place",
}

export const example = (
  <MediaScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
