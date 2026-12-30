# QuorumPanel

Voices of the cluster. `onChange` reports the selected index in `i`.

```tsx
import { QuorumPanel } from 'netaspid-ui-kit'

export const example = (
  <QuorumPanel
    label={"Majority"}
    options={["Node A","Node B","Witness"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
