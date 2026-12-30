# Checkbox

A labeled checkbox. Use `checked` or `defaultChecked`. Read `event.target.checked` on change.

```tsx
import { Checkbox } from 'netaspid-ui-kit'

export const example = <Checkbox label="Notifications" onChange={event => console.log(event.target.checked)} />
```
