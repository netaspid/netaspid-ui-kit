# RouteTrace

Package route. `onChange` reports the local control state.

```tsx
import { RouteTrace } from 'netaspid-ui-kit'

export const example = (
  <RouteTrace
    label={"Gateway"}
    options={["edge-a","core","edge-b"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
