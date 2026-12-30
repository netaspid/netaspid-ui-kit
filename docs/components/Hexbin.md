# Hexbin

Hexagonal density. `i` selects the period.

```tsx
import { Hexbin } from 'netaspid-ui-kit'

export const example = (
  <Hexbin
    label={"Load"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
