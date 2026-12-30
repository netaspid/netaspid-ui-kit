# ShortcutEditor

Keyboard shortcuts. `onChange` reports the local snapshot after input.

```tsx
import { ShortcutEditor } from 'netaspid-ui-kit'

export const example = (
  <ShortcutEditor
    onChange={state => console.log(state)}
  />
)
```
