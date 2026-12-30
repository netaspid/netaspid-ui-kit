# EmailInput

Postal address. `vals` holds the current input values.

```tsx
import { EmailInput } from 'netaspid-ui-kit'

export const example = (
  <EmailInput
    label={"Recipient"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
