# SessionManager

Active sessions. `onChange` reports the local control state.

```tsx
import { SessionManager } from 'netaspid-ui-kit'

export const example = (
  <SessionManager
    label={"Clients"}
    options={["Laptop","Tablet","Telephone"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
