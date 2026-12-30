# TimePicker

A native time field. Use `HH:mm` or `HH:mm:ss`. Set `step` in seconds.

```tsx
import { TimePicker } from 'netaspid-ui-kit'

export const example = <TimePicker label="Time" defaultValue="09:30" onChange={event => console.log(event.target.value)} />
```
