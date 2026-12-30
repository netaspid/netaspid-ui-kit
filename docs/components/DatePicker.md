# DatePicker

A native date input with the Input props and a required label. Use `YYYY-MM-DD` for value, default value and limits. The change event provides the date or an empty string in `event.target.value`.

[Props and types](../../src/DatePicker.tsx)

## Usage

```tsx
import { DatePicker } from 'netaspid-ui-kit'

export const example = <DatePicker label="Start" defaultValue="2026-12-30"
  onChange={event => console.log(event.target.value)} />
```
