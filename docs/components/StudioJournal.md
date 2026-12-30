# StudioJournal

Route history / Photo studios. `i` selects the final stage shown in the history.

```tsx
import { StudioJournal, type DomainProfile } from 'netaspid-ui-kit'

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
  <StudioJournal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
