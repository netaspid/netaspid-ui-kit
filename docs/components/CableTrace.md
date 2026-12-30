# CableTrace

Cable route. `onChange` reports the local control state.

```tsx
import { CableTrace } from 'netaspid-ui-kit'

export const example = (
  <CableTrace
    label={"Line A"}
    options={["Port 1","Patch panel","Node"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
