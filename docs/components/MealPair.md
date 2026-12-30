# MealPair

Record comparison / Delivery of food. `i` and `k2` select the objects to compare.

```tsx
import { MealPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <MealPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
