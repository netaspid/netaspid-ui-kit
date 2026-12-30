# KanbanLane

Kanban’s path. `onChange` reports the local control state.

```tsx
import { KanbanLane } from 'netaspid-ui-kit'

export const example = (
  <KanbanLane
    label={"At work"}
    options={["Collection","Comparison","Payment"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
