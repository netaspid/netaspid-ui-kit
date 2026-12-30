# KbdSequence

Key sequences. `onChange` reports the local control state.

```tsx
import { KbdSequence } from 'netaspid-ui-kit'

export const example = (
  <KbdSequence
    label={"Getting to the task"}
    options={["G","T"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
