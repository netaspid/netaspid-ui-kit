# MediaLookup

Item lookup / Media planning. `i` selects an object and its value.

```tsx
import { MediaLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <MediaLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
