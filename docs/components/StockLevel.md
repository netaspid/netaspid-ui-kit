# StockLevel

Residue of goods. `vals` holds the current input values.

```tsx
import { StockLevel } from 'netaspid-ui-kit'

export const example = (
  <StockLevel
    label={"In the warehouse"}
    options={["23","%"]}
    onChange={state => console.log(state)}
  />
)
```
