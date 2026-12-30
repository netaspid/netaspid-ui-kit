# UpdatePrompt

Proposal for updating. `onChange` reports the local control state.

```tsx
import { UpdatePrompt } from 'netaspid-ui-kit'

export const example = (
  <UpdatePrompt
    label={"Version 3.2 ready"}
    options={["download"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
