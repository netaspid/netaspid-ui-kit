# CourierBooking

Scheduled action / Courier delivery. `i` selects an object, `k` selects a time slot and `x` marks booking.

```tsx
import { CourierBooking, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Courier",
  type: "delivery",
  name: "Courier delivery",
  ic: "truck",
  names: ["Order 508","Order 321","Order 880"],
  stages: ["Item","On the way","Delivered"],
  measure: "Shoulder",
  unit: "km",
  base: 11,
  verb: "Pass it on",
}

export const example = (
  <CourierBooking
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
