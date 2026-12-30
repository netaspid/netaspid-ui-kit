# TabOverflow

Hidden tabs. `onChange` reports the local control state.

```tsx
import { TabOverflow } from 'netaspid-ui-kit'

export const example = (
  <TabOverflow
    label={"Documents"}
    options={["Estimates","Brief","Plan","Sketches","Archive"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
