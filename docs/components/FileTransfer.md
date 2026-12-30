# FileTransfer

File transfer. `onChange` reports the local control state.

```tsx
import { FileTransfer } from 'netaspid-ui-kit'

export const example = (
  <FileTransfer
    label={"Buffer"}
    options={["Materials","Fonts","Resources"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
