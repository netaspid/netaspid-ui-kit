# Switch

A labeled switch. Use `checked` or `defaultChecked`. The change event provides the boolean in `event.target.checked`.

```tsx
import { Switch } from 'netaspid-ui-kit'

export const example = <Switch label="Autopreservation" defaultChecked onChange={event => console.log(event.target.checked)} />
```
