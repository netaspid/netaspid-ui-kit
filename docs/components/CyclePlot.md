# CyclePlot

Seasonality. `i` selects the period.

```tsx
import { CyclePlot } from 'netaspid-ui-kit'

export const example = (
  <CyclePlot
    label={"Weekly"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
