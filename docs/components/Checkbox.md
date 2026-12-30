# Checkbox

Provide a label and standard input attributes. Use `checked` for controlled state or `defaultChecked` for an initial value. Read the new boolean from `event.target.checked` in the input change handler.

[Props and types](../../src/Checkbox.tsx)

## Usage

```tsx
import { Checkbox } from 'netaspid-ui-kit'

export const example = <Checkbox label="Notifications" onChange={event => console.log(event.target.checked)} />
```
