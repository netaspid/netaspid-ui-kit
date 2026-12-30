# CourierPriorityPicker

Urgentness / Courier delivery. `i` selects an object. `inner` holds the nested control state. `onNavigate` receives the destination identifier.

```tsx
import { CourierPriorityPicker, type DomainProfile } from 'netaspid-ui-kit'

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
  <CourierPriorityPicker
    profile={profile}
    onAction={command => console.log(command)}
    onNavigate={target => console.log(target)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
