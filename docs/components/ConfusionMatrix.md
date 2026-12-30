# ConfusionMatrix

Matrix of errors. `i` selects the period.

```tsx
import { ConfusionMatrix } from 'netaspid-ui-kit'

export const example = (
  <ConfusionMatrix
    label={"Predictions"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
