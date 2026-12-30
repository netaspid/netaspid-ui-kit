# Snackbar

Cancellation in notice. `onChange` reports the local control state.

```tsx
import { Snackbar } from 'netaspid-ui-kit'

export const example = (
  <Snackbar
    label={"Moved to the archives"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
