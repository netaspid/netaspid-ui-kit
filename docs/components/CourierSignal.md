# CourierSignal

Analytics dashboard / Courier delivery. `i` selects the object and `k` selects the chart mode.

```tsx
import { CourierSignal, type DomainProfile } from 'netaspid-ui-kit'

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
  <CourierSignal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
