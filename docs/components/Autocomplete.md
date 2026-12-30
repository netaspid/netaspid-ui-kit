# Autocomplete

Select one item from a searchable list. Supply a label and options with a value and display label. Filtering matches labels and descriptions. The optional placeholder defaults to “Type part of a name”. Supports the same controlled and uncontrolled values as Select. Requires the HTML Popover API. `onChange(value)` receives the selected key.

[Props and types](../../src/Autocomplete.tsx)

## Usage

```tsx
import { Autocomplete } from 'netaspid-ui-kit'

export const example = <Autocomplete label="City" options={[{ value: 'msk', label: 'Moscow' }]}
  onChange={key => console.log(key)} />
```
