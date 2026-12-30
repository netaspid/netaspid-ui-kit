# PlanSelector

Rate selection. `onChange` reports the selected index in `i`.

```tsx
import { PlanSelector } from 'netaspid-ui-kit'

export const example = (
  <PlanSelector
    label={"Subscription"}
    options={["Start","Profi","Business"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
