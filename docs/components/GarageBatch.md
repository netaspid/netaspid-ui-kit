# GarageBatch

Batch operation / Autoservice. `set` lists the selected indices and `x` confirms the operation.

```tsx
import { GarageBatch, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Garage",
  type: "slots",
  name: "Autoservice",
  ic: "maintenance",
  names: ["Box A","Box B","Lift"],
  stages: ["Available","Waiting","Busy"],
  measure: "Normal clock",
  unit: "h",
  base: 3,
  verb: "Designate",
}

export const example = (
  <GarageBatch
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
