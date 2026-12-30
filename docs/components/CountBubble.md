# CountBubble

Counter report. `onChange` reports the local control state.

```tsx
import { CountBubble } from 'netaspid-ui-kit'

export const example = (
  <CountBubble
    label={"Notifications"}
    options={["bell"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
