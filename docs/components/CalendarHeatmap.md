# CalendarHeatmap

Calendar activity. `i` selects the period.

```tsx
import { CalendarHeatmap } from 'netaspid-ui-kit'

export const example = (
  <CalendarHeatmap
    label={"Visits"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
