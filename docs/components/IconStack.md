# IconStack

Composite sign. `onChange` reports the local control state.

```tsx
import { IconStack } from 'netaspid-ui-kit'

export const example = (
  <IconStack
    label={"Document agreed"}
    options={["article","check"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
