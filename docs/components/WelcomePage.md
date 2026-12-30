# WelcomePage

Greeting. `vals` holds the current input values.

```tsx
import { WelcomePage } from 'netaspid-ui-kit'

export const example = (
  <WelcomePage
    label={"Start your project"}
    options={["layers"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
