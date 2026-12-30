# LogTail

The flow of events. `onChange` reports the local control state.

```tsx
import { LogTail } from 'netaspid-ui-kit'

export const example = (
  <LogTail
    label={"Operations"}
    options={["Assembly","Review","Launch","Synchronization","Done"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
