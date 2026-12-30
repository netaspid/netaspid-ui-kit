# Stepper

Stages. `onAction` reports the activated command.

```tsx
import { Stepper } from 'netaspid-ui-kit'

export const example = (
  <Stepper
    onAction={command => console.log(command)}
  />
)
```
