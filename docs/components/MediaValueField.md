# MediaValueField

Baseline deviation / Media planning. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { MediaValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <MediaValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
