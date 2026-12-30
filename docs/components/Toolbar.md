# Toolbar

Toolbar. `onChange` reports the selected index in `i`.

```tsx
import { Toolbar } from 'netaspid-ui-kit'

export const example = (
  <Toolbar
    label={"Object"}
    options={["edit","copy","lock","trash"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
