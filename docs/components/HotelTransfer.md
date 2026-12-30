# HotelTransfer

Ownership transfer / Hotels. `x` marks transfer to the next owner.

```tsx
import { HotelTransfer, type DomainProfile } from 'netaspid-ui-kit'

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
  <HotelTransfer
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
