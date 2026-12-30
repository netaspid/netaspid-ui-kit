# SupportLookup

Item lookup / Support. `i` selects an object and its value.

```tsx
import { SupportLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <SupportLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
