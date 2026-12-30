# DeployMarker

Release mark. `onChange` reports the local control state.

```tsx
import { DeployMarker } from 'netaspid-ui-kit'

export const example = (
  <DeployMarker
    label={"Versions"}
    options={["v1","v2","v3","v4"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
