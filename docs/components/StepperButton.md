# StepperButton

Pair of step buttons. `onChange` reports the quantity in `q`.

```tsx
import { StepperButton } from 'netaspid-ui-kit'

export const example = (
  <StepperButton
    label={"Copies"}
    options={["copy"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
