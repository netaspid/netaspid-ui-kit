# SupportRule

Selection rule / Support. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { SupportRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Support",
  type: "flow",
  name: "Support",
  ic: "headset",
  names: ["Access","Report","Interface"],
  stages: ["Request","Answer","Closed"],
  measure: "Waiting",
  unit: "min",
  base: 16,
  verb: "Pass it on",
}

export const example = (
  <SupportRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
