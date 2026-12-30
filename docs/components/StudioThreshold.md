# StudioThreshold

Threshold check / Photo studios. `vals.sum` sets the threshold for highlighting values.

```tsx
import { StudioThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <StudioThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
