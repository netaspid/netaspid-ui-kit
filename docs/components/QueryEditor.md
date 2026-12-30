# QueryEditor

Fragments of the request. `vals` holds the current input values.

```tsx
import { QueryEditor } from 'netaspid-ui-kit'

export const example = (
  <QueryEditor
    label={"Selection"}
    options={["region = EU","avg > 12","limit 10"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
