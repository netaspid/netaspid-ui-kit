# CodeSnippet

Copying the code. `onAction` reports the command. `x` tracks activation.

```tsx
import { CodeSnippet } from 'netaspid-ui-kit'

export const example = (
  <CodeSnippet
    label={"ui.open()"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
