# TreeSelect

Enclosed list. `onChange` reports the local control state.

```tsx
import { TreeSelect } from 'netaspid-ui-kit'

export const example = (
  <TreeSelect
    label={"Placement"}
    options={["Europe","North","South","Centre"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
