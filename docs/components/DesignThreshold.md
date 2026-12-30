# DesignThreshold

Threshold check / Designing. `vals.sum` sets the threshold for highlighting values.

```tsx
import { DesignThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <DesignThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
