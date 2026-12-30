# LaunchPage

Product landing. `onChange` reports the plan, billing cycle and email. The `submitted` flag marks a completed form.

```tsx
import { LaunchPage } from 'netaspid-ui-kit'

export const example = (
  <LaunchPage
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
