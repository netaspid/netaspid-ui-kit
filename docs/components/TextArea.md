# TextArea

A labeled multiline input with native textarea attributes such as rows, maxLength, value and defaultValue. Accepts an error message. Setting maxLength displays a character counter. Read the entered text from `event.target.value`.

[Props and types](../../src/TextArea.tsx)

## Usage

```tsx
import { TextArea } from 'netaspid-ui-kit'

export const example = <TextArea label="Description" rows={3} maxLength={120}
  onChange={event => console.log(event.target.value)} />
```
