# Select

A searchable popover with a single selection. `onChange` receives the selected option key.

```tsx
import { Select } from 'netaspid-ui-kit'

export const example = <Select label="Period" options={[{ value: 'day', label: 'Day' }]}
  onChange={key => console.log(key)} />
```
