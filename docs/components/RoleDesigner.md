# RoleDesigner

Designer of rights. `onChange` reports the selected indices in `set`.

```tsx
import { RoleDesigner } from 'netaspid-ui-kit'

export const example = (
  <RoleDesigner
    label={"Manager"}
    options={["Read","Change","Publish"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
