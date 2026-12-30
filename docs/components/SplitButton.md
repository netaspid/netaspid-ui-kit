# SplitButton

The primary button calls `onClick`. The menu calls `onSelect` with the selected item key.

```tsx
import { SplitButton } from 'netaspid-ui-kit'

export const example = <SplitButton menuLabel="Format" items={[{ value: 'csv', label: 'CSV' }]}
  onClick={() => console.log('pdf')} onSelect={format => console.log(format)}>Download PDF</SplitButton>
```
