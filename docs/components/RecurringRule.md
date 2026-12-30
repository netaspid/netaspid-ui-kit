# RecurringRule

Recurrence rule. `onChange` reports the selected indices in `set`.

```tsx
import { RecurringRule } from 'netaspid-ui-kit'

export const example = (
  <RecurringRule
    label={"Every week"}
    options={["Mon","Wed","Fri","Sun"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
