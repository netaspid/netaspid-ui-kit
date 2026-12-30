# SupportSelectionTotal

Selection total / Support. `set` lists the objects included in the total.

```tsx
import { SupportSelectionTotal, type DomainProfile } from 'netaspid-ui-kit'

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
  <SupportSelectionTotal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
