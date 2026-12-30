# SwimlaneChart

Parallel tracks. `i` selects the period.

```tsx
import { SwimlaneChart } from 'netaspid-ui-kit'

export const example = (
  <SwimlaneChart
    label={"Challenges"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
