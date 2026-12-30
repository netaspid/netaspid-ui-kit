# Waitlist

Waiting list. `onChange` reports the local control state.

```tsx
import { Waitlist } from 'netaspid-ui-kit'

export const example = (
  <Waitlist
    label={"Places"}
    options={["Group A","Group B","Group C"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
