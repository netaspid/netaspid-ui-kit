# TokenEditor

Accent editor. `onChange` reports the local control state.

```tsx
import { TokenEditor } from 'netaspid-ui-kit'

export const example = (
  <TokenEditor
    label={"Color of the subject"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
