# AppLauncher

Appendix menu. `onAction` reports the activated command.

```tsx
import { AppLauncher } from 'netaspid-ui-kit'

export const example = (
  <AppLauncher
    onAction={command => console.log(command)}
  />
)
```
