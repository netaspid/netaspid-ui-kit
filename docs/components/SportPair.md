# SportPair

Record comparison / Sports clubs. `i` and `k2` select the objects to compare.

```tsx
import { SportPair, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Sport",
  type: "slots",
  name: "Sports clubs",
  ic: "activity",
  names: ["Court 1","Court 2","Manege"],
  stages: ["Available","Selection","Booking"],
  measure: "Training",
  unit: "min",
  base: 45,
  verb: "Sign up",
}

export const example = (
  <SportPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
