# WindowSwitcher

Choice of window. `onChange` reports the local control state.

```tsx
import { WindowSwitcher } from 'netaspid-ui-kit'

export const example = (
  <WindowSwitcher
    label={"Windows"}
    options={["terminal","browser","folder"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
