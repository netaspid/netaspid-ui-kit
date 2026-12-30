# MealRank

Ranking / Delivery of food. `x` toggles the sort direction.

```tsx
import { MealRank, type DomainProfile } from 'netaspid-ui-kit'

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
  <MealRank
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
