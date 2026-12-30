# InvoiceStatus

Status of account. `onChange` reports the local control state.

```tsx
import { InvoiceStatus } from 'netaspid-ui-kit'

export const example = (
  <InvoiceStatus
    label={"Account 304"}
    options={["Created","Sent","Paid for"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
