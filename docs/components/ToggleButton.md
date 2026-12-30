# ToggleButton

Fixed button. `onAction` reports the command. `x` tracks activation.

```tsx
import { ToggleButton } from 'netaspid-ui-kit'

export const example = (
  <ToggleButton
    label={"Secure"}
    options={["pin"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
