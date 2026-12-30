# CodeEditor

Markup editor. `vals` holds the current input values.

```tsx
import { CodeEditor } from 'netaspid-ui-kit'

export const example = (
  <CodeEditor
    label={"**New** pattern"}
    onChange={state => console.log(state)}
  />
)
```
