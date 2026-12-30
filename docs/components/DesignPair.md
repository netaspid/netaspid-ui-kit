# DesignPair

Record comparison / Designing. `i` and `k2` select the objects to compare.

```tsx
import { DesignPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <DesignPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
