# OHLC

Price touches. `i` selects the period.

```tsx
import { OHLC } from 'netaspid-ui-kit'

export const example = (
  <OHLC
    label={"Quotes"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
