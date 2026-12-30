# RangePicker

Initial dates use `YYYY-MM-DD`. `onChange(start, end)` reports both values as either field changes.

```tsx
import { RangePicker } from 'netaspid-ui-kit'

export const example = <RangePicker start="2026-12-01" onChange={(start, end) => console.log(start, end)} />
```
