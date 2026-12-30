# HotkeyCapture

Recording the combination. `onChange` reports the local control state.

```tsx
import { HotkeyCapture } from 'netaspid-ui-kit'

export const example = (
  <HotkeyCapture
    label={"Get to the task"}
    options={["Alt","G"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
