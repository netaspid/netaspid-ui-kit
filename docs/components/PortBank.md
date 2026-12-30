# PortBank

Bank of Ports. `onChange` reports the local control state.

```tsx
import { PortBank } from 'netaspid-ui-kit'

export const example = (
  <PortBank
    label={"Switch"}
    options={["port"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
