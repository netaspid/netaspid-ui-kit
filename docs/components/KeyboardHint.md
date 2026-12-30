# KeyboardHint

Tip of combination. `onChange` reports the local control state.

```tsx
import { KeyboardHint } from 'netaspid-ui-kit'

export const example = (
  <KeyboardHint
    label={"Retry the change"}
    options={["Ctrl","Shift","Z"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
