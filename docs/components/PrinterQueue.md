# PrinterQueue

Printing assignments. `onChange` reports the local control state.

```tsx
import { PrinterQueue } from 'netaspid-ui-kit'

export const example = (
  <PrinterQueue
    label={"Printer"}
    options={["Document","Account","Register"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
