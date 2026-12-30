# MediaRule

Selection rule / Media planning. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { MediaRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <MediaRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
