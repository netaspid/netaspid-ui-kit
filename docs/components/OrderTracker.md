# OrderTracker

Order path. `onAction` reports the activated command.

```tsx
import { OrderTracker } from 'netaspid-ui-kit'

export const example = (
  <OrderTracker
    onAction={command => console.log(command)}
  />
)
```
