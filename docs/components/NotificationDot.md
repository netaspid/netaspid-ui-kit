# NotificationDot

Indicator of new. `onChange` reports the local control state.

```tsx
import { NotificationDot } from 'netaspid-ui-kit'

export const example = (
  <NotificationDot
    label={"Communications"}
    options={["chat"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
