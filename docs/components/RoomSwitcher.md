# RoomSwitcher

Choosing a room. `onChange` reports the local control state.

```tsx
import { RoomSwitcher } from 'netaspid-ui-kit'

export const example = (
  <RoomSwitcher
    label={"Premises"}
    options={["kitchen","sofa","bed"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
