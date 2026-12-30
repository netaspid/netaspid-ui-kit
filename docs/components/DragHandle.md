# DragHandle

Transfer handle. `onChange` reports the local control state.

```tsx
import { DragHandle } from 'netaspid-ui-kit'

export const example = (
  <DragHandle
    label={"Layers"}
    options={["Signatures","Labels","Basis"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
