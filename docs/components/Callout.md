# Callout

Explanation highlighted. `onChange` reports the local control state.

```tsx
import { Callout } from 'netaspid-ui-kit'

export const example = (
  <Callout
    label={"New version available"}
    options={["info"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
