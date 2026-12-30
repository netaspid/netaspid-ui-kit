# Footnote

Footnote. `onChange` reports the local control state.

```tsx
import { Footnote } from 'netaspid-ui-kit'

export const example = (
  <Footnote
    label={"See also. typography"}
    options={["book"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
