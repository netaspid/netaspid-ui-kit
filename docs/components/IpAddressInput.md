# IpAddressInput

Network address. `vals` holds the current input values.

```tsx
import { IpAddressInput } from 'netaspid-ui-kit'

export const example = (
  <IpAddressInput
    label={"IPv4-address"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
