# TextArea

A multiline field. `maxLength` enables a character counter. `onChange` receives the textarea event.

```tsx
import { TextArea } from 'netaspid-ui-kit'

export const example = <TextArea label="Description" rows={3} maxLength={120}
  onChange={event => console.log(event.target.value)} />
```
