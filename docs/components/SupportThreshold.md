# SupportThreshold

Threshold check / Support. `vals.sum` sets the threshold for highlighting values.

```tsx
import { SupportThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <SupportThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
