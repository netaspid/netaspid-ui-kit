# InstallmentPicker

Term of payment. `onChange` reports the selected index in `i`.

```tsx
import { InstallmentPicker } from 'netaspid-ui-kit'

export const example = (
  <InstallmentPicker
    label={"Payments"}
    options={["3 mo","6 mo","12 mo"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
