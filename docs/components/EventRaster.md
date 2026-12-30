# EventRaster

Map of events. `i` selects the period.

```tsx
import { EventRaster } from 'netaspid-ui-kit'

export const example = (
  <EventRaster
    label={"Events"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
