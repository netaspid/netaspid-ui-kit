# PhoneInput

Phone number. `vals` holds the current input values.

```tsx
import { PhoneInput } from 'netaspid-ui-kit'

export const example = (
  <PhoneInput
    label={"Contact"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
