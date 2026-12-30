# RentalLookup

Item lookup / Rental of equipment. `i` selects an object and its value.

```tsx
import { RentalLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <RentalLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
