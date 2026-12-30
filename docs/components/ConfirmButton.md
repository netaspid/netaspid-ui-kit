# ConfirmButton

Protected action. `onAction` reports the command. `x` tracks activation.

```tsx
import { ConfirmButton } from 'netaspid-ui-kit'

export const example = (
  <ConfirmButton
    label={"Delete publication"}
    options={["archive"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
