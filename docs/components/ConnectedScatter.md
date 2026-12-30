# ConnectedScatter

Trajectory of observations. `i` selects the period.

```tsx
import { ConnectedScatter } from 'netaspid-ui-kit'

export const example = (
  <ConnectedScatter
    label={"Cycle"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
