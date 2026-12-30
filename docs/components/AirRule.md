# AirRule

Selection rule / Air quality. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { AirRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <AirRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
