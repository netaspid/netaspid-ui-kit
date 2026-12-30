# WorkspaceDock

Application dock. `onChange` reports the local control state.

```tsx
import { WorkspaceDock } from 'netaspid-ui-kit'

export const example = (
  <WorkspaceDock
    label={"Chosen"}
    options={["folder","terminal","globe","settings"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
