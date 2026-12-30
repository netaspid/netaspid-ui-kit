# StudioPair

Record comparison / Photo studios. `i` and `k2` select the objects to compare.

```tsx
import { StudioPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <StudioPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
