# ClipboardHistory

Buffer history. `onChange` reports the local control state.

```tsx
import { ClipboardHistory } from 'netaspid-ui-kit'

export const example = (
  <ClipboardHistory
    label={"Buffer"}
    options={["Heading","Code","Paragraph","Link","Address"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
