# MealLookup

Item lookup / Delivery of food. `i` selects an object and its value.

```tsx
import { MealLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <MealLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
