# UndoHistory

History of edits. `onChange` reports the local control state.

```tsx
import { UndoHistory } from 'netaspid-ui-kit'

export const example = (
  <UndoHistory
    label={"Version"}
    options={["1","2","3","4","5"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
