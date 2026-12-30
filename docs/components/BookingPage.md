# BookingPage

Booking choices. `onChange` reports the local control state.

```tsx
import { BookingPage } from 'netaspid-ui-kit'

export const example = (
  <BookingPage
    label={"December 2026"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
