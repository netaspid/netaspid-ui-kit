# MediaPair

Record comparison / Media planning. `i` and `k2` select the objects to compare.

```tsx
import { MediaPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <MediaPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
