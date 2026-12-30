# IconButton

Supply an icon name and an accessible name using `aria-label`. Supports Button props except children and icon position. The variant defaults to ghost and the title defaults to the accessible name. An enabled button passes the native React click event to `onClick`.

[Props and types](../../src/IconButton.tsx)

## Usage

```tsx
import { IconButton } from 'netaspid-ui-kit'

export const example = <IconButton icon="refresh" aria-label="Update" onClick={() => location.reload()} />
```
