# WorkflowBuilder

Process editor. `onChange` reports the local control state.

```tsx
import { WorkflowBuilder } from 'netaspid-ui-kit'

export const example = (
  <WorkflowBuilder
    label={"Branch"}
    options={["Event","Filter conditions","Action"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
