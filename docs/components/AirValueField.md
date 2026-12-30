# AirValueField

Baseline deviation / Air quality. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { AirValueField, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Air",
  type: "watch",
  name: "Air quality",
  ic: "wind",
  names: ["Park","Centre","Plaza"],
  stages: ["Norma","Signal","Verified"],
  measure: "Index",
  unit: "units.",
  base: 54,
  verb: "Mark",
}

export const example = (
  <AirValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
