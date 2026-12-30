# Thresholds

Threshold lines. Pass equal-length read and write series with at least two finite values each.

```tsx
import { Thresholds } from 'netaspid-ui-kit'

export const example = (
  <Thresholds
    series={{ read: [10, 20, 15], write: [5, 8, 6] }}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
