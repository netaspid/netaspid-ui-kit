# MealThreshold

Threshold check / Delivery of food. `vals.sum` sets the threshold for highlighting values.

```tsx
import { MealThreshold, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Meal",
  type: "delivery",
  name: "Delivery of food",
  ic: "kitchen",
  names: ["Coffee","Lunch","Set №4"],
  stages: ["Kitchen","Courier","Issued"],
  measure: "Waiting",
  unit: "min",
  base: 24,
  verb: "Pass it on",
}

export const example = (
  <MealThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
