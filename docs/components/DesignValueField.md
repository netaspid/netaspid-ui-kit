# DesignValueField

Baseline deviation / Designing. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { DesignValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <DesignValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
