# RentalValueField

Baseline deviation / Rental of equipment. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { RentalValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <RentalValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
