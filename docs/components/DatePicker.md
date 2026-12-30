# DatePicker

A native date field. Use `YYYY-MM-DD` for values and limits. Read the date from `event.target.value`.

```tsx
import { DatePicker } from 'netaspid-ui-kit'

export const example = <DatePicker label="Start" defaultValue="2026-12-30"
  onChange={event => console.log(event.target.value)} />
```
