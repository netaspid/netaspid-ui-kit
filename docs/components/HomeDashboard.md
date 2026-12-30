# HomeDashboard

Home panel. `vals` holds the current input values.

```tsx
import { HomeDashboard } from 'netaspid-ui-kit'

export const example = (
  <HomeDashboard
    label={"My house"}
    options={["heater","lamp","curtains"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
