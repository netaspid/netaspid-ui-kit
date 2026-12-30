# SnapshotLine

History of photographs. `onChange` reports the local control state.

```tsx
import { SnapshotLine } from 'netaspid-ui-kit'

export const example = (
  <SnapshotLine
    label={"Recovery points"}
    options={["Mon","Tue","Wed","Thu","Fri"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
