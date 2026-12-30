# SupportShare

Metric breakdown / Support. `i` selects the object whose share appears as a percentage.

```tsx
import { SupportShare, type DomainProfile } from 'netaspid-ui-kit'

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
  <SupportShare
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
