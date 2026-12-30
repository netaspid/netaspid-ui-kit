# CurrencyPair

Currency comparison. `onChange` reports the local control state.

```tsx
import { CurrencyPair } from 'netaspid-ui-kit'

export const example = (
  <CurrencyPair
    label={"Index"}
    options={["CNY","USD"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
