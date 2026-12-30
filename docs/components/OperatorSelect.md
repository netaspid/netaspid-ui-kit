# OperatorSelect

Comparison operator. `onChange` reports the selected index in `i`.

```tsx
import { OperatorSelect } from 'netaspid-ui-kit'

export const example = (
  <OperatorSelect
    label={"Filter conditions"}
    options={["At least","At most","Equal to"]}
    onChange={state => console.log(state)}
  />
)
```
