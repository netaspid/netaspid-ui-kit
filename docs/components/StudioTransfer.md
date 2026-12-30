# StudioTransfer

Ownership transfer / Photo studios. `x` marks transfer to the next owner.

```tsx
import { StudioTransfer, type DomainProfile } from 'netaspid-ui-kit'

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
  <StudioTransfer
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
