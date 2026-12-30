# TowerPair

Record comparison / Telecom. `i` and `k2` select the objects to compare.

```tsx
import { TowerPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <TowerPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
