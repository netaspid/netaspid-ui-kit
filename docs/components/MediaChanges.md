# MediaChanges

Change preview / Media planning. `x` marks a rejected change.

```tsx
import { MediaChanges, type DomainProfile } from 'netaspid-ui-kit'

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
  <MediaChanges
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
