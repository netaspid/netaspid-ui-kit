# GarageLookup

Item lookup / Autoservice. `i` selects an object and its value.

```tsx
import { GarageLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <GarageLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
