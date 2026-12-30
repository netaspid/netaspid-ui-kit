# FloatingAction

Floating action. `onAction` reports the command. `x` tracks activation.

```tsx
import { FloatingAction } from 'netaspid-ui-kit'

export const example = (
  <FloatingAction
    label={"Create"}
    options={["plus"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
