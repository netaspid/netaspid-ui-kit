# SelectOption

Supply a value and label, with an optional description, icon, ID and disabled state. The selected flag controls the selection mark and the active flag controls tab focus. Choosing an enabled option calls `onSelect(value)`.

[Props and types](../../src/SelectOption.tsx)

## Usage

```tsx
import { SelectOption } from 'netaspid-ui-kit'

export const example = <div role="listbox" aria-label="Period">
  <SelectOption value="day" label="Day" onSelect={value => console.log(value)} />
</div>
```
