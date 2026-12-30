# StudioBatch

Batch operation / Photo studios. `set` lists the selected indices and `x` confirms the operation.

```tsx
import { StudioBatch, type DomainProfile } from 'netaspid-ui-kit'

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
  <StudioBatch
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
