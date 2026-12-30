# SportValueField

Baseline deviation / Sports clubs. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { SportValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <SportValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
