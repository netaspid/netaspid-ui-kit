# SupportPair

Record comparison / Support. `i` and `k2` select the objects to compare.

```tsx
import { SupportPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <SupportPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
