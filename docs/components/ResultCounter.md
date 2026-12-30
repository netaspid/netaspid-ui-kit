# ResultCounter

Dynamic number. `onChange` reports the local control state.

```tsx
import { ResultCounter } from 'netaspid-ui-kit'

export const example = (
  <ResultCounter
    label={"Projects"}
    options={["128","pcs."]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
