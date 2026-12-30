# ButtonGroup

Choose one option by key. `value` controls selection, `defaultValue` sets the initial key and `onChange` reports the new key.

```tsx
import { ButtonGroup } from 'netaspid-ui-kit'

export const example = <ButtonGroup label="Period" options={[
  { value: 'day', label: 'Day' }, { value: 'week', label: 'Week' },
]} onChange={value => console.log(value)} />
```
