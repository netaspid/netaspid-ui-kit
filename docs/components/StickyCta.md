# StickyCta

Fixed action. `onAction` reports the command. `x` tracks activation.

```tsx
import { StickyCta } from 'netaspid-ui-kit'

export const example = (
  <StickyCta
    label={"Leave the application"}
    options={["play"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
