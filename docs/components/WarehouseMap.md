# WarehouseMap

Address storage. `onChange` reports `id`, `view`, `qty`, `picked`.

```tsx
import { WarehouseMap } from 'netaspid-ui-kit'

export const example = (
  <WarehouseMap
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
