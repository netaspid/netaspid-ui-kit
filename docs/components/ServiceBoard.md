# ServiceBoard

Address board. `onChange` reports `past`, `future`, `values`.

```tsx
import { ServiceBoard } from 'netaspid-ui-kit'

export const example = (
  <ServiceBoard
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
