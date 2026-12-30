# IconLabel

Signature with a sign. `onAction` reports the command. `x` tracks activation.

```tsx
import { IconLabel } from 'netaspid-ui-kit'

export const example = (
  <IconLabel
    label={"Open the workspace"}
    options={["workspaces"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
