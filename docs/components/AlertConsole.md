# AlertConsole

Monitoring centre. `onChange` reports `id`, `filter`, `minute`, `until`, `acked`.

```tsx
import { AlertConsole } from 'netaspid-ui-kit'

export const example = (
  <AlertConsole
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
