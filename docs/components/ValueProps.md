# ValueProps

Advantages. `onChange` reports the local control state.

```tsx
import { ValueProps } from 'netaspid-ui-kit'

export const example = (
  <ValueProps
    label={"Platform"}
    options={["clock","shield","flow"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
