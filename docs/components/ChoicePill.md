# ChoicePill

Choice of regime. `onChange` reports the selected index in `i`.

```tsx
import { ChoicePill } from 'netaspid-ui-kit'

export const example = (
  <ChoicePill
    label={"Availability"}
    options={["Online","Busy","Moved away"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
