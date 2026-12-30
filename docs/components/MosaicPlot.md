# MosaicPlot

Plaza mosaics. `i` selects the period.

```tsx
import { MosaicPlot } from 'netaspid-ui-kit'

export const example = (
  <MosaicPlot
    label={"Revenue"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
