# PullQuote

Highlighted quote. `onChange` reports the local control state.

```tsx
import { PullQuote } from 'netaspid-ui-kit'

export const example = (
  <PullQuote
    label={"Good navigation helps to see the city through the eyes of a pedestrian."}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
