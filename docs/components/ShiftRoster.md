# ShiftRoster

Schedule of duty. `onChange` reports the local control state.

```tsx
import { ShiftRoster } from 'netaspid-ui-kit'

export const example = (
  <ShiftRoster
    label={"Today"}
    options={["user","user","users"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
