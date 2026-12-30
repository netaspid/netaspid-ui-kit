# OptionList

Supply a label, options and `onSelect(value)`. Each option has a key, label and optional description, icon and disabled state. The list supports arrow-key navigation. Control selection through the selected keys (empty by default) and the multiple flag. Each selection reports one key to the parent.

[Props and types](../../src/OptionList.tsx)

## Usage

```tsx
import { OptionList } from 'netaspid-ui-kit'

export const example = <OptionList label="Period" options={[{ value: 'day', label: 'Day' }]}
  onSelect={value => console.log(value)} />
```
