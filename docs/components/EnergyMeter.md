# EnergyMeter

Energy consumption. Pass equal-length read and write series with at least two finite values each.

```tsx
import { EnergyMeter } from 'netaspid-ui-kit'

export const example = (
  <EnergyMeter
    series={{ read: [10, 20, 15], write: [5, 8, 6] }}
  />
)
```
