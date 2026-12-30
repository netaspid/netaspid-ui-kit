# CourierValueField

Baseline deviation / Courier delivery. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { CourierValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <CourierValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
