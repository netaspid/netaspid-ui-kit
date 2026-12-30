# StatusBanner

Status of service. `onChange` reports the local control state.

```tsx
import { StatusBanner } from 'netaspid-ui-kit'

export const example = (
  <StatusBanner
    label={"Canal rebuilt"}
    options={["success"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
