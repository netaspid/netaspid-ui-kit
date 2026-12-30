# GanttChart

Gantt chart. `i` selects the period.

```tsx
import { GanttChart } from 'netaspid-ui-kit'

export const example = (
  <GanttChart
    label={"Deadline"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
