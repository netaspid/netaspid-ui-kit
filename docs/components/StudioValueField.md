# StudioValueField

Baseline deviation / Photo studios. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { StudioValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <StudioValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
