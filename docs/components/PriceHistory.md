# PriceHistory

History of price. `onChange` reports the local control state.

```tsx
import { PriceHistory } from 'netaspid-ui-kit'

export const example = (
  <PriceHistory
    label={"Cost"}
    options={["1240","₽"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
