# TaskTile

Task tiles. `onChange` reports the local control state.

```tsx
import { TaskTile } from 'netaspid-ui-kit'

export const example = (
  <TaskTile
    label={"Website update"}
    options={["Prototype","Text","Review"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
