# CursorPagination

Issuance of cursors. `onChange` reports the local control state.

```tsx
import { CursorPagination } from 'netaspid-ui-kit'

export const example = (
  <CursorPagination
    label={"The following recordings"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
