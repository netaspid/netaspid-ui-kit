# ButtonGroup

Provide a label and options with a key, label and optional disabled state. One option is active at a time. Use `value` or `defaultValue` to select it, or let the group choose the first enabled option. The optional size controls all buttons. Mouse and keyboard selection call `onChange(value)`.

[Props and types](../../src/ButtonGroup.tsx)

## Usage

```tsx
import { ButtonGroup } from 'netaspid-ui-kit'

export const example = <ButtonGroup label="Period" options={[
  { value: 'day', label: 'Day' }, { value: 'week', label: 'Week' },
]} onChange={value => console.log(value)} />
```
