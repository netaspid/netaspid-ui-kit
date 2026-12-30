# DocumentationTree

Reference tree. `onChange` reports the local control state.

```tsx
import { DocumentationTree } from 'netaspid-ui-kit'

export const example = (
  <DocumentationTree
    label={"Instruction"}
    options={["Start","Installation","Settings","Modules"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
