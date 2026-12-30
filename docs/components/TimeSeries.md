# TimeSeries

Time series. Pass equal-length `read` and `write` arrays with at least two finite values each. Drag across the plot to zoom. Double-click to reset the range.

```tsx
import { TimeSeries } from 'netaspid-ui-kit'

export const example = (
  <TimeSeries
    series={{ read: [10, 20, 15], write: [5, 8, 6] }}
    onAction={command => console.log(command)}
  />
)
```
