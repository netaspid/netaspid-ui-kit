# Select

Supply a label and options with a value, display label and optional description, icon and disabled state. Supports a placeholder, disabled state, controlled value and default value. The popover filters by label and description and calls `onChange(value)` with the selected key. Requires the HTML Popover API.

[Props and types](../../src/Select.tsx)

## Usage

```tsx
import { Select } from 'netaspid-ui-kit'

export const example = <Select label="Period" options={[{ value: 'day', label: 'Day' }]}
  onChange={key => console.log(key)} />
```
