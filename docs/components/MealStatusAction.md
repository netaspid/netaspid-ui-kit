# MealStatusAction

Status action / Delivery of food. `i` selects the object. `x` marks completion.

```tsx
import { MealStatusAction, type DomainProfile } from 'netaspid-ui-kit'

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
  <MealStatusAction
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
