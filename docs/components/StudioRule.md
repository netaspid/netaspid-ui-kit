# StudioRule

Selection rule / Photo studios. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { StudioRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Studio",
  type: "slots",
  name: "Photo studios",
  ic: "image",
  names: ["Cyclorama","Loft","Pavilion"],
  stages: ["Open","Request","Booking"],
  measure: "Rentals",
  unit: "₽",
  base: 2500,
  verb: "Book",
}

export const example = (
  <StudioRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
