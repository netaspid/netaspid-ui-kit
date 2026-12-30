# AccessMatrix

Rights and inheritance. `onChange` reports `base`, `settled`, `version`.

```tsx
import { AccessMatrix } from 'netaspid-ui-kit'

export const example = (
  <AccessMatrix
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
