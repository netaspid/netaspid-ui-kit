# ExpenseProjection

Period forecast / Advance reports. `q` sets the number of periods used to calculate the forecast.

```tsx
import { ExpenseProjection, type DomainProfile } from 'netaspid-ui-kit'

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
  <ExpenseProjection
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
