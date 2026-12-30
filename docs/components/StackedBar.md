# StackedBar

Cumulative columns. Pass equal-length read and write series with at least two finite values each.

```tsx
import { StackedBar } from 'netaspid-ui-kit'

export const example = (
  <StackedBar
    series={{ read: [10, 20, 15], write: [5, 8, 6] }}
  />
)
```
