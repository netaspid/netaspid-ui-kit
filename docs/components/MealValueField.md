# MealValueField

Baseline deviation / Delivery of food. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { MealValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <MealValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
