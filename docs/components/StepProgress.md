# StepProgress

Stages of operation. `onChange` reports the local control state.

```tsx
import { StepProgress } from 'netaspid-ui-kit'

export const example = (
  <StepProgress
    label={"Export"}
    options={["Preparation","Assembly","Conservation"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
