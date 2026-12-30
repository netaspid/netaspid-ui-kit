# InviteField

Request for an invitation. `vals` holds the current input values.

```tsx
import { InviteField } from 'netaspid-ui-kit'

export const example = (
  <InviteField
    label={"Get access"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
