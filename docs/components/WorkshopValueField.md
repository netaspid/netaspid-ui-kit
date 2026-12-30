# WorkshopValueField

Baseline deviation / Production. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { WorkshopValueField, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Workshop",
  type: "flow",
  name: "Production",
  ic: "factory",
  names: ["Node A","Corps","Section 9"],
  stages: ["Assembly","Monitoring","Release"],
  measure: "Release",
  unit: "pcs.",
  base: 64,
  verb: "Move forward",
}

export const example = (
  <WorkshopValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
