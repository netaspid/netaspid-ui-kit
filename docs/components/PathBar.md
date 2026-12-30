# PathBar

Line of path. `onChange` reports the local control state.

```tsx
import { PathBar } from 'netaspid-ui-kit'

export const example = (
  <PathBar
    label={"Projects"}
    options={["Home","Materials","Mobile"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
