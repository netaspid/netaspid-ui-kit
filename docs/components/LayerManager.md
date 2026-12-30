# LayerManager

Canvas layers. `onChange` reports the local control state.

```tsx
import { LayerManager } from 'netaspid-ui-kit'

export const example = (
  <LayerManager
    label={"Stack"}
    options={["Inscriptions","Sizes","Drawing"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
