# Tag

A removable tag with a text label and a required `onRemove()` handler. Remove the item from the parent collection in the handler. Supports Button props except variant, icon and onClick.

[Props and types](../../src/Tag.tsx)

## Usage

```tsx
import { Tag } from 'netaspid-ui-kit'

export const example = <Tag onRemove={() => console.log('Delete the tag')}>Server</Tag>
```
