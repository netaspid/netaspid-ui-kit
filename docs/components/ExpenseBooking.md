# ExpenseBooking

Scheduled action / Advance reports. `i` selects an object, `k` selects a time slot and `x` marks booking.

```tsx
import { ExpenseBooking, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Expense",
  type: "review",
  name: "Advance reports",
  ic: "receipt",
  names: ["Passage","Hotel","Training"],
  stages: ["Filed","Bridging","Accepted"],
  measure: "Expenditure",
  unit: "₽",
  base: 8600,
  verb: "Accept",
}

export const example = (
  <ExpenseBooking
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
