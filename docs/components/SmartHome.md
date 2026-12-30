# SmartHome

Rooms and scenes. `onChange` reports `id`, `saved`, `areas`.

```tsx
import { SmartHome } from 'netaspid-ui-kit'

export const example = (
  <SmartHome
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
