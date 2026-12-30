# ViewSwitcher

View switcher. `onChange` reports the local control state.

```tsx
import { ViewSwitcher } from 'netaspid-ui-kit'

export const example = (
  <ViewSwitcher
    label={"Materials"}
    options={["Table","Grid","List"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
