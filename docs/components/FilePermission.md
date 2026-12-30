# FilePermission

Access to the file. `onChange` reports the selected index in `i`.

```tsx
import { FilePermission } from 'netaspid-ui-kit'

export const example = (
  <FilePermission
    label={"Link"}
    options={["Just me","Team","All"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
