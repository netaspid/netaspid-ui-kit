# SportThreshold

Threshold check / Sports clubs. `vals.sum` sets the threshold for highlighting values.

```tsx
import { SportThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <SportThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
