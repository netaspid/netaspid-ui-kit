# AutomationChain

Automation chain. `onChange` reports the local control state.

```tsx
import { AutomationChain } from 'netaspid-ui-kit'

export const example = (
  <AutomationChain
    label={"Sunset"}
    options={["Event","Sensor","Light"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
