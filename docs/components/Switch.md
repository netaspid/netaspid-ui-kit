# Switch

A labeled checkbox with the switch role. Use `defaultChecked` for the initial value or `checked` for a controlled switch. Read the new state from `event.target.checked`.

[Props and types](../../src/Switch.tsx)

## Usage

```tsx
import { Switch } from 'netaspid-ui-kit'

export const example = <Switch label="Autopreservation" defaultChecked onChange={event => console.log(event.target.checked)} />
```
