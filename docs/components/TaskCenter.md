# TaskCenter

Centre for background tasks. `onChange` reports the local control state.

```tsx
import { TaskCenter } from 'netaspid-ui-kit'

export const example = (
  <TaskCenter
    label={"Processing"}
    options={["Synchronization","Indexation","Review"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
