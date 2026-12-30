# SupportValueField

Baseline deviation / Support. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { SupportValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <SupportValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
