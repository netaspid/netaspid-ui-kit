# NestedCommand

Intentional actions. `onChange` reports the selected index in `i`.

```tsx
import { NestedCommand } from 'netaspid-ui-kit'

export const example = (
  <NestedCommand
    label={"Add"}
    options={["Page","Reference","Section"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
