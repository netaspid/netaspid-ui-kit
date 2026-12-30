# CourierRule

Selection rule / Courier delivery. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { CourierRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <CourierRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
