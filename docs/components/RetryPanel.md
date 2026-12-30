# RetryPanel

Retry an operation. `onChange` reports the local control state.

```tsx
import { RetryPanel } from 'netaspid-ui-kit'

export const example = (
  <RetryPanel
    label={"Synchronization failure"}
    options={["refresh"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
