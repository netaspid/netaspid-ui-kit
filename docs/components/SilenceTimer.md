# SilenceTimer

Silence time. `onChange` reports the local control state.

```tsx
import { SilenceTimer } from 'netaspid-ui-kit'

export const example = (
  <SilenceTimer
    label={"Turn it off"}
    options={["15 min","30 min","1 hour","1 daylight"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
