# MealRule

Selection rule / Delivery of food. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { MealRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <MealRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
