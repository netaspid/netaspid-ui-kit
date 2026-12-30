# RentalJournal

Route history / Rental of equipment. `i` selects the final stage shown in the history.

```tsx
import { RentalJournal, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Rental",
  type: "quota",
  name: "Rental of equipment",
  ic: "virtual",
  names: ["Camera","A tripod","Light"],
  stages: ["Plan","Booking","Issued"],
  measure: "Sets",
  unit: "pcs.",
  base: 24,
  verb: "Issue",
}

export const example = (
  <RentalJournal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
