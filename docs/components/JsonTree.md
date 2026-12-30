# JsonTree

Inspector JSON. `onChange` reports the local control state.

```tsx
import { JsonTree } from 'netaspid-ui-kit'

export const example = (
  <JsonTree
    label={"response"}
    options={["data","items","meta","status"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
