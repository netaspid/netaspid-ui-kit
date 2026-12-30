# SprintRule

Selection rule / Team resources. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { SprintRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Sprint",
  type: "quota",
  name: "Team resources",
  ic: "board",
  names: ["Service","Portal","Terminal"],
  stages: ["Plan","Assessment","Taken"],
  measure: "Reserve",
  unit: "h",
  base: 72,
  verb: "Highlight",
}

export const example = (
  <SprintRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
