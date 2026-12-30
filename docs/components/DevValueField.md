# DevValueField

Baseline deviation / Development of software. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { DevValueField, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Dev",
  type: "flow",
  name: "Development of software",
  ic: "code",
  names: ["Interface","Service","Tests"],
  stages: ["Plan","Development","Revue"],
  measure: "Assessment",
  unit: "h",
  base: 21,
  verb: "Move over",
}

export const example = (
  <DevValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
