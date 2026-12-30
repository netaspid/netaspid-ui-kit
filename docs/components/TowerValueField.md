# TowerValueField

Baseline deviation / Telecom. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { TowerValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <TowerValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
