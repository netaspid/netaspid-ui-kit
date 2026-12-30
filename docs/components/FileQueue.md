# FileQueue

Loading queue. `onChange` reports the local control state.

```tsx
import { FileQueue } from 'netaspid-ui-kit'

export const example = (
  <FileQueue
    label={"Investments"}
    options={["Estimates.xlsx","Plan.pdf","Brief.md"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
