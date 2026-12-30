# RepeaterField

Repeatable fields. `vals` holds the current input values.

```tsx
import { RepeaterField } from 'netaspid-ui-kit'

export const example = (
  <RepeaterField
    label={"Participants"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
