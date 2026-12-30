# RentalChecklist

Completeness check / Rental of equipment. `set` holds the indices of checked objects.

```tsx
import { RentalChecklist, type DomainProfile } from 'netaspid-ui-kit'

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
  <RentalChecklist
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
