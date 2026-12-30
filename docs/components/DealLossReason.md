# DealLossReason

Reason for refusal. `onChange` reports the selected index in `i`.

```tsx
import { DealLossReason } from 'netaspid-ui-kit'

export const example = (
  <DealLossReason
    label={"Closure"}
    options={["Budget","Deadline","Changed plans"]}
    onChange={state => console.log(state)}
  />
)
```
