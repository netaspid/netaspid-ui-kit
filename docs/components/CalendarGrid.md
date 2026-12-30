# CalendarGrid

Calendar grid. `onChange` reports the local control state.

```tsx
import { CalendarGrid } from 'netaspid-ui-kit'

export const example = (
  <CalendarGrid
    label={"December 2026"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
