# ActionTile

Action tiles. `onAction` reports the command. `x` tracks activation.

```tsx
import { ActionTile } from 'netaspid-ui-kit'

export const example = (
  <ActionTile
    label={"New board"}
    options={["board"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
