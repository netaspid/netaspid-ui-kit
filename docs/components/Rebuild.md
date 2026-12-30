# Rebuild

Set `initialState.progress` from 0 to 100 and `initialState.running` during a rebuild. The Continue button emits `rebuild`.

```tsx
import { Rebuild } from 'netaspid-ui-kit'

export const example = (
  <Rebuild
    initialState={{ progress: 68, running: false }}
    onAction={command => console.log(command)}
  />
)
```
