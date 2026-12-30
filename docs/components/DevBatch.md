# DevBatch

Batch operation / Development of software. `set` lists the selected indices and `x` confirms the operation.

```tsx
import { DevBatch, type DomainProfile } from 'netaspid-ui-kit'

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
  <DevBatch
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
