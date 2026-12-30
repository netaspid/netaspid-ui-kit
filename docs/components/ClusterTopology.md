# ClusterTopology

Cluster of nodes. `onChange` reports the local control state.

```tsx
import { ClusterTopology } from 'netaspid-ui-kit'

export const example = (
  <ClusterTopology
    label={"Playground"}
    options={["server"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
