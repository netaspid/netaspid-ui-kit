# MultiSelect

Supply a label and options with values and display labels. Options can include an icon, description and disabled state. Use `value` or `defaultValue` for an array of selected keys. The default selection is empty. The searchable popover shows selections as tags and calls `onChange(values)` with the full selection. Requires the HTML Popover API.

[Props and types](../../src/MultiSelect.tsx)

## Usage

```tsx
import { MultiSelect } from 'netaspid-ui-kit'

export const example = <MultiSelect label="Groups" options={[
  { value: 'a', label: 'First' }, { value: 'b', label: 'Second second' },
]} onChange={keys => console.log(keys)} />
```
