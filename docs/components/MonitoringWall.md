# MonitoringWall

Monitoring screen. Pass equal-length read and write series with at least two finite values each.

```tsx
import { MonitoringWall } from 'netaspid-ui-kit'

export const example = (
  <MonitoringWall
    series={{ read: [10, 20, 15], write: [5, 8, 6] }}
    onAction={command => console.log(command)}
  />
)
```
