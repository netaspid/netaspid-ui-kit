# RentalPair

Record comparison / Rental of equipment. `i` and `k2` select the objects to compare.

```tsx
import { RentalPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <RentalPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
