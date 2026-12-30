# IntegrationSetup

Master of Integrations. `vals` holds the current input values.

```tsx
import { IntegrationSetup } from 'netaspid-ui-kit'

export const example = (
  <IntegrationSetup
    label={"Export"}
    options={["Source","Format","Done"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
