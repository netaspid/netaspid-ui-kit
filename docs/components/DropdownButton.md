# DropdownButton

Menu button. `onChange` reports the selected index in `i`.

```tsx
import { DropdownButton } from 'netaspid-ui-kit'

export const example = (
  <DropdownButton
    label={"Send"}
    options={["Letter","By reference","Team"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
