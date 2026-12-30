# FocusRing

Focus indicator. `onChange` reports the local control state.

```tsx
import { FocusRing } from 'netaspid-ui-kit'

export const example = (
  <FocusRing
    label={"Press Tab"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
