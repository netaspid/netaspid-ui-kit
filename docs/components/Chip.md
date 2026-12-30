# Chip

Toggle a secondary button with `selected` or `defaultSelected`. `onSelectedChange` reports the next boolean.

```tsx
import { Chip } from 'netaspid-ui-kit'

export const example = <Chip onSelectedChange={enabled => console.log(enabled)}>Chosen</Chip>
```
