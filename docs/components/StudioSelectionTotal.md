# StudioSelectionTotal

Selection total / Photo studios. `set` lists the objects included in the total.

```tsx
import { StudioSelectionTotal, type DomainProfile } from 'netaspid-ui-kit'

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
  <StudioSelectionTotal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
