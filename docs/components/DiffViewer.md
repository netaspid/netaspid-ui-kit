# DiffViewer

Version comparison. `onChange` reports the local control state.

```tsx
import { DiffViewer } from 'netaspid-ui-kit'

export const example = (
  <DiffViewer
    label={"Limit"}
    options={["240","480"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
