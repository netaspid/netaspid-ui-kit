# HotelChecklist

Completeness check / Hotels. `set` holds the indices of checked objects.

```tsx
import { HotelChecklist, type DomainProfile } from 'netaspid-ui-kit'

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
  <HotelChecklist
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
