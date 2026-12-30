# RouteStops

Stops. `onChange` reports the local control state.

```tsx
import { RouteStops } from 'netaspid-ui-kit'

export const example = (
  <RouteStops
    label={"Route"}
    options={["Warehouse","Item 7","Office"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
