# PinPad

Screen-keyboard. `onChange` reports the local control state.

```tsx
import { PinPad } from 'netaspid-ui-kit'

export const example = (
  <PinPad
    label={"Access code"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
