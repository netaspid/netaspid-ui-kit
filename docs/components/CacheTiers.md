# CacheTiers

Cache levels. `onChange` reports the local control state.

```tsx
import { CacheTiers } from 'netaspid-ui-kit'

export const example = (
  <CacheTiers
    label={"Reading"}
    options={["RAM","NVMe","SSD"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
