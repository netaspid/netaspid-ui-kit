# Streamgraph

Time streams. `i` selects the period.

```tsx
import { Streamgraph } from 'netaspid-ui-kit'

export const example = (
  <Streamgraph
    label={"Audience"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
