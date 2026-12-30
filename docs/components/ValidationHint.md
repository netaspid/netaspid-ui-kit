# ValidationHint

Symbols counter. `vals` holds the current input values.

```tsx
import { ValidationHint } from 'netaspid-ui-kit'

export const example = (
  <ValidationHint
    label={"Signed"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
