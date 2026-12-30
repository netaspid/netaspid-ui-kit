# Radio

Group options by `name` and give each a unique `value`. The change event provides the selected value.

```tsx
import { Radio } from 'netaspid-ui-kit'

export const example = <Radio name="period" value="day" label="Day" onChange={event => console.log(event.target.value)} />
```
