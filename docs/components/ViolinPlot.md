# ViolinPlot

Violin chart. `i` selects the period.

```tsx
import { ViolinPlot } from 'netaspid-ui-kit'

export const example = (
  <ViolinPlot
    label={"Delay"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
