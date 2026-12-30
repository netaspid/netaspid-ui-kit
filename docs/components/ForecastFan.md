# ForecastFan

Prediction fan. `i` selects the period.

```tsx
import { ForecastFan } from 'netaspid-ui-kit'

export const example = (
  <ForecastFan
    label={"Demand"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
