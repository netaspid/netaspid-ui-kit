# AppPermissions

Access to applications. `onChange` reports the selected indices in `set`.

```tsx
import { AppPermissions } from 'netaspid-ui-kit'

export const example = (
  <AppPermissions
    label={"Browser"}
    options={["Camera","Sound","Location"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
