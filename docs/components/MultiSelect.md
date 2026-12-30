# MultiSelect

A searchable list with removable tags. `onChange` receives the full array of selected keys.

```tsx
import { MultiSelect } from 'netaspid-ui-kit'

export const example = <MultiSelect label="Groups" options={[
  { value: 'a', label: 'First' }, { value: 'b', label: 'Second second' },
]} onChange={keys => console.log(keys)} />
```
