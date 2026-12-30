# Badge

Wrap content in Badge and supply a numeric count. Zero and negative counts hide the badge. Counts above `max` display the maximum followed by a plus sign. The default maximum is 99.

[Props and types](../../src/Badge.tsx)

## Usage

```tsx
import { Badge } from 'netaspid-ui-kit'

export const example = <Badge count={12} max={9}>Communications</Badge>
```
