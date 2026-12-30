# RentalRule

Selection rule / Rental of equipment. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { RentalRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <RentalRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
