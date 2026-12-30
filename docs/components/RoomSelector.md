# RoomSelector

Choice of negotiation. `onChange` reports the local control state.

```tsx
import { RoomSelector } from 'netaspid-ui-kit'

export const example = (
  <RoomSelector
    label={"Office"}
    options={["South","North","East"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
