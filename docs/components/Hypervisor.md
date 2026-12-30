# Hypervisor

Virtual machines. `onChange` reports the local control state.

```tsx
import { Hypervisor } from 'netaspid-ui-kit'

export const example = (
  <Hypervisor
    label={"Host"}
    options={["virtual","virtual","virtual"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
