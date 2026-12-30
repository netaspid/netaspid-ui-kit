# ChurnRisk

Risk of outflow. `onChange` reports the local control state.

```tsx
import { ChurnRisk } from 'netaspid-ui-kit'

export const example = (
  <ChurnRisk
    label={"Assessment"}
    options={["32","%"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
