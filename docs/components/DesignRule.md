# DesignRule

Selection rule / Designing. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { DesignRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Design",
  type: "review",
  name: "Designing",
  ic: "geometry",
  names: ["Plan","Facade","Cut"],
  stages: ["Sketch","Review","Approved"],
  measure: "Leafs",
  unit: "pcs.",
  base: 16,
  verb: "Agree",
}

export const example = (
  <DesignRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
