# InlineCode

Fragment of the team. `onAction` reports the command. `x` tracks activation.

```tsx
import { InlineCode } from 'netaspid-ui-kit'

export const example = (
  <InlineCode
    label={"ui.toggle()"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
