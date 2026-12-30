# MealPriorityPicker

Urgentness / Delivery of food. `i` selects an object. `inner` holds the nested control state. `onNavigate` receives the destination identifier.

```tsx
import { MealPriorityPicker, type DomainProfile } from 'netaspid-ui-kit'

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
  <MealPriorityPicker
    profile={profile}
    onAction={command => console.log(command)}
    onNavigate={target => console.log(target)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
