# ShortcutInput

Entering a combination. `onChange` reports the local control state.

```tsx
import { ShortcutInput } from 'netaspid-ui-kit'

export const example = (
  <ShortcutInput
    label={"Quick access"}
    options={["Alt","K"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
