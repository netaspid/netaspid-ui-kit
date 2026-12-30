# TimePicker

A labeled native time input with Input props. Use `HH:mm` or `HH:mm:ss` for time values and seconds for step. Read the time or an empty string from `event.target.value`.

[Props and types](../../src/TimePicker.tsx)

## Usage

```tsx
import { TimePicker } from 'netaspid-ui-kit'

export const example = <TimePicker label="Time" defaultValue="09:30" onChange={event => console.log(event.target.value)} />
```
