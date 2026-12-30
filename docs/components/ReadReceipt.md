# ReadReceipt

Viewed by participants. `onChange` reports the selected index in `i`.

```tsx
import { ReadReceipt } from 'netaspid-ui-kit'

export const example = (
  <ReadReceipt
    label={"Read it"}
    options={["Anna Belova","Lev Orlov","Mira Lee"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
