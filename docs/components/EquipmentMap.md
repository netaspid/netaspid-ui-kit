# EquipmentMap

Equipment map. `onChange` reports `id`, `view`, `filter`, `lost`, `led`.

```tsx
import { EquipmentMap } from 'netaspid-ui-kit'

export const example = (
  <EquipmentMap
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
