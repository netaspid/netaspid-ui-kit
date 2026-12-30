# ObjectExplorer

Facility inspector. `onChange` reports `id`, `tab`, `view`, `checks`, `pools`.

```tsx
import { ObjectExplorer } from 'netaspid-ui-kit'

export const example = (
  <ObjectExplorer
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
