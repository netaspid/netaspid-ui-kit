# ServiceDependency

Service dependencies. `onChange` reports the local control state.

```tsx
import { ServiceDependency } from 'netaspid-ui-kit'

export const example = (
  <ServiceDependency
    label={"Requests"}
    options={["cloud"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
