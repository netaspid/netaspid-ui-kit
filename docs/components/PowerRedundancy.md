# PowerRedundancy

Power reserve. `onChange` reports the local control state.

```tsx
import { PowerRedundancy } from 'netaspid-ui-kit'

export const example = (
  <PowerRedundancy
    label={"Distribution"}
    options={["Entering A","Entering B"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
