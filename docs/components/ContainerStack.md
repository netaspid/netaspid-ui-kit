# ContainerStack

Consumption of containers. `onChange` reports the local control state.

```tsx
import { ContainerStack } from 'netaspid-ui-kit'

export const example = (
  <ContainerStack
    label={"CPU"}
    options={["API","Index","Queue"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
