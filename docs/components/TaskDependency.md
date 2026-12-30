# TaskDependency

Dependence of tasks. `onChange` reports the local control state.

```tsx
import { TaskDependency } from 'netaspid-ui-kit'

export const example = (
  <TaskDependency
    label={"Plan"}
    options={["board"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
