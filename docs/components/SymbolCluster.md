# SymbolCluster

Icon with a sign. `onChange` reports the local control state.

```tsx
import { SymbolCluster } from 'netaspid-ui-kit'

export const example = (
  <SymbolCluster
    label={"Verified"}
    options={["shield","check"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
