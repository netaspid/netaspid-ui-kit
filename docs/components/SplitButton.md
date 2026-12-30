# SplitButton

Combines a primary action and a menu trigger. Provide Button props, a menu label, items and `onSelect(value)`. The primary action calls `onClick(event)`, while menu selection reports an item key. Loading disables the menu trigger.

[Props and types](../../src/SplitButton.tsx)

## Usage

```tsx
import { SplitButton } from 'netaspid-ui-kit'

export const example = <SplitButton menuLabel="Format" items={[{ value: 'csv', label: 'CSV' }]}
  onClick={() => console.log('pdf')} onSelect={format => console.log(format)}>Download PDF</SplitButton>
```
