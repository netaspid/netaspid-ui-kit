# StageRail

Stages of transaction. `onAction` reports the activated command.

```tsx
import { StageRail } from 'netaspid-ui-kit'

export const example = (
  <StageRail
    onAction={command => console.log(command)}
  />
)
```
