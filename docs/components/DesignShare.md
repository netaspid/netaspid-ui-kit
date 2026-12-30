# DesignShare

Metric breakdown / Designing. `i` selects the object whose share appears as a percentage.

```tsx
import { DesignShare, type DomainProfile } from 'netaspid-ui-kit'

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
  <DesignShare
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
