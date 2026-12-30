# NetworkFabric

Network factory. `onChange` reports the local control state.

```tsx
import { NetworkFabric } from 'netaspid-ui-kit'

export const example = (
  <NetworkFabric
    label={"Segment"}
    options={["network"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
