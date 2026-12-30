# MergeConflict

Conflict resolution. `onChange` reports the selected index in `i`.

```tsx
import { MergeConflict } from 'netaspid-ui-kit'

export const example = (
  <MergeConflict
    label={"Record version"}
    options={["Local","From the server"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
