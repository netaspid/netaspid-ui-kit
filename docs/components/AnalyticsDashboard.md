# AnalyticsDashboard

Analytics. Pass equal-length read and write series with at least two finite values each.

```tsx
import { AnalyticsDashboard } from 'netaspid-ui-kit'

export const example = (
  <AnalyticsDashboard
    series={{ read: [10, 20, 15], write: [5, 8, 6] }}
    onAction={command => console.log(command)}
  />
)
```
