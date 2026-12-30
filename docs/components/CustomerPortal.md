# CustomerPortal

Client’s office. `vals` holds the current input values.

```tsx
import { CustomerPortal } from 'netaspid-ui-kit'

export const example = (
  <CustomerPortal
    label={"Orders"}
    options={["New","On the way","Archive"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
