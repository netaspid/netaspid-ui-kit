# PipelineMonitor

Graph of implementation. `onChange` reports `id`, `done`, `attempts`.

```tsx
import { PipelineMonitor } from 'netaspid-ui-kit'

export const example = (
  <PipelineMonitor
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
