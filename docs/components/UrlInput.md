# UrlInput

Page address. `vals` holds the current input values.

```tsx
import { UrlInput } from 'netaspid-ui-kit'

export const example = (
  <UrlInput
    label={"Website"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
