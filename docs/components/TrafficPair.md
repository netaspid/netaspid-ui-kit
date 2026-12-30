# TrafficPair

Incoming and Outgoing Traffic. `onChange` reports the local control state.

```tsx
import { TrafficPair } from 'netaspid-ui-kit'

export const example = (
  <TrafficPair
    label={"Network"}
    options={["Entrance","Exit"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
