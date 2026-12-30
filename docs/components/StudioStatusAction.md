# StudioStatusAction

Status action / Photo studios. `i` selects the object. `x` marks completion.

```tsx
import { StudioStatusAction, type DomainProfile } from 'netaspid-ui-kit'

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
  <StudioStatusAction
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
