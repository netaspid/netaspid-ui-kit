# TraceSpan

Comparing challenges. `onChange` reports the local control state.

```tsx
import { TraceSpan } from 'netaspid-ui-kit'

export const example = (
  <TraceSpan
    label={"Duration"}
    options={["81 ms","123 ms"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
