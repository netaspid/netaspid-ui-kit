# RentalScene

Selection of kit. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { RentalScene, type DomainProfile } from 'netaspid-ui-kit'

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
  <RentalScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
