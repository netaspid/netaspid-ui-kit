# ResourcePlanner

Resource bookings. `onChange` reports `room`, `time`, `len`, `booked`, `busy`.

```tsx
import { ResourcePlanner } from 'netaspid-ui-kit'

export const example = (
  <ResourcePlanner
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
