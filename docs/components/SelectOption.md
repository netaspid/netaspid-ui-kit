# SelectOption

An option with a stable key, label and optional description or icon. `onSelect` receives the key.

```tsx
import { SelectOption } from 'netaspid-ui-kit'

export const example = <div role="listbox" aria-label="Period">
  <SelectOption value="day" label="Day" onSelect={value => console.log(value)} />
</div>
```
