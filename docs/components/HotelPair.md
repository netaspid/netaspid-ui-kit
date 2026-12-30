# HotelPair

Record comparison / Hotels. `i` and `k2` select the objects to compare.

```tsx
import { HotelPair, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Hotel",
  type: "slots",
  name: "Hotels",
  ic: "bed",
  names: ["Number 12","Suite 3","Studio 8"],
  stages: ["Preparing","Verified","Settlement"],
  measure: "Tariff",
  unit: "₽",
  base: 5400,
  verb: "Schedule a ride",
}

export const example = (
  <HotelPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
