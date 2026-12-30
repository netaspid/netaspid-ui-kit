# LoadingButton

Waiting button. `onAction` reports the command. `x` tracks activation.

```tsx
import { LoadingButton } from 'netaspid-ui-kit'

export const example = (
  <LoadingButton
    label={"Save"}
    options={["save"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
