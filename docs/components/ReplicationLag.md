# ReplicationLag

Backlog of the copy. `onChange` reports the local control state.

```tsx
import { ReplicationLag } from 'netaspid-ui-kit'

export const example = (
  <ReplicationLag
    label={"Lag"}
    options={["23","s"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
