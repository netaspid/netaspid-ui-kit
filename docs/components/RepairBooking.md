# RepairBooking

Scheduled action / Repair of machinery. `i` selects an object, `k` selects a time slot and `x` marks booking.

```tsx
import { RepairBooking, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Repair",
  type: "flow",
  name: "Repair of machinery",
  ic: "maintenance",
  names: ["Laptop","Tablet","Monitor"],
  stages: ["Examination","Repairs","Pickup"],
  measure: "Labour costs",
  unit: "h",
  base: 4,
  verb: "Pass it on",
}

export const example = (
  <RepairBooking
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
