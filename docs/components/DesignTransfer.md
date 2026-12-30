# DesignTransfer

Ownership transfer / Designing. `x` marks transfer to the next owner.

```tsx
import { DesignTransfer, type DomainProfile } from 'netaspid-ui-kit'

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
  <DesignTransfer
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
