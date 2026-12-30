# SportChecklist

Completeness check / Sports clubs. `set` holds the indices of checked objects.

```tsx
import { SportChecklist, type DomainProfile } from 'netaspid-ui-kit'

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
  <SportChecklist
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
