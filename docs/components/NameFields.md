# NameFields

Field of name. `vals` holds the current input values.

```tsx
import { NameFields } from 'netaspid-ui-kit'

export const example = (
  <NameFields
    label={"Names"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
