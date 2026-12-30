# PoolQuota

Capacity limit. `vals` holds the current input values.

```tsx
import { PoolQuota } from 'netaspid-ui-kit'

export const example = (
  <PoolQuota
    label={"Quota"}
    options={["72","%"]}
    onChange={state => console.log(state)}
  />
)
```
