# TowerRule

Selection rule / Telecom. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { TowerRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Tower",
  type: "watch",
  name: "Telecom",
  ic: "signal",
  names: ["Point 8","Sector A","Sector B"],
  stages: ["Norma","Signal","Verified"],
  measure: "Delay",
  unit: "ms",
  base: 30,
  verb: "Accept",
}

export const example = (
  <TowerRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
