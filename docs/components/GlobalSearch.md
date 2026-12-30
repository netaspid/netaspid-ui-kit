# GlobalSearch

Search by section. `onChange` reports the selected index in `i`.

```tsx
import { GlobalSearch } from 'netaspid-ui-kit'

export const example = (
  <GlobalSearch
    label={"The whole system"}
    options={["Profile","Settings","Subscriptions","Payments"]}
    onChange={state => console.log(state)}
  />
)
```
