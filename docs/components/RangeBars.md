# RangeBars

Value intervals. `i` selects the period.

```tsx
import { RangeBars } from 'netaspid-ui-kit'

export const example = (
  <RangeBars
    label={"Temperature"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
