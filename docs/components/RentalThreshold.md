# RentalThreshold

Threshold check / Rental of equipment. `vals.sum` sets the threshold for highlighting values.

```tsx
import { RentalThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <RentalThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
