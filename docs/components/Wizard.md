# Wizard

Master of settings. `onAction` reports the activated command.

```tsx
import { Wizard } from 'netaspid-ui-kit'

export const example = (
  <Wizard
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
