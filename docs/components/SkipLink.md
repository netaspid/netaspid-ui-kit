# SkipLink

Navigation pass. `onChange` reports the local control state.

```tsx
import { SkipLink } from 'netaspid-ui-kit'

export const example = (
  <SkipLink
    label={"To the contents"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
