# RichTextToolbar

Formatting text. `vals` holds the current input values.

```tsx
import { RichTextToolbar } from 'netaspid-ui-kit'

export const example = (
  <RichTextToolbar
    label={"New note"}
    options={["Bold-faced","Italic","Emphasized"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
