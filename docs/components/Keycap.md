# Keycap

Keyboard. `onChange` reports the local control state.

```tsx
import { Keycap } from 'netaspid-ui-kit'

export const example = (
  <Keycap
    label={"Command palette"}
    options={["Ctrl","K"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
