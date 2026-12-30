# TruncateText

Consolidated text. `onChange` reports the local control state.

```tsx
import { TruncateText } from 'netaspid-ui-kit'

export const example = (
  <TruncateText
    label={"Project of urban navigation and renewal of transport scheme"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
