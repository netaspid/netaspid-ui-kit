# HostMapping

Access to nodes. `onChange` reports the local control state.

```tsx
import { HostMapping } from 'netaspid-ui-kit'

export const example = (
  <HostMapping
    label={"Hosts"}
    options={["server"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
