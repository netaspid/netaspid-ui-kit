# IntegrationCloud

Integration. `onChange` reports the local control state.

```tsx
import { IntegrationCloud } from 'netaspid-ui-kit'

export const example = (
  <IntegrationCloud
    label={"Connections"}
    options={["flow"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
