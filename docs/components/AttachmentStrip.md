# AttachmentStrip

Investments. `onChange` reports the local control state.

```tsx
import { AttachmentStrip } from 'netaspid-ui-kit'

export const example = (
  <AttachmentStrip
    label={"Files"}
    options={["article","image","receipt"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
