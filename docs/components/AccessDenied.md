# AccessDenied

Access denied. `onChange` reports the local control state.

```tsx
import { AccessDenied } from 'netaspid-ui-kit'

export const example = (
  <AccessDenied
    label={"Finance section"}
    options={["lock"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
