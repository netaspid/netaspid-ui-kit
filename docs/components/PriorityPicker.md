# PriorityPicker

Priority. `onChange` reports the selected index in `i`.

```tsx
import { PriorityPicker } from 'netaspid-ui-kit'

export const example = (
  <PriorityPicker
    label={"Request"}
    options={["Low","Medium","Urgent"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
