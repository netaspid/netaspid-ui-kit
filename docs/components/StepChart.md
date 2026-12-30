# StepChart

Step-by-step schedule. `i` selects the period.

```tsx
import { StepChart } from 'netaspid-ui-kit'

export const example = (
  <StepChart
    label={"Residue"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
