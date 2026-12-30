# PasswordMeter

Password filling scale. `vals` holds the current input values.

```tsx
import { PasswordMeter } from 'netaspid-ui-kit'

export const example = (
  <PasswordMeter
    label={"Password reliability"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
