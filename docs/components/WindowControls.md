# WindowControls

Window buttons. `onChange` reports the selected index in `i`.

```tsx
import { WindowControls } from 'netaspid-ui-kit'

export const example = (
  <WindowControls
    label={"Window"}
    options={["minimize","maximize","close"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
