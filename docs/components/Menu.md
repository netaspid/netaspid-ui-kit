# Menu

Supply items with a value, a label and optional icon and disabled state. Customize the trigger with IconButton props. Selecting an enabled item closes the popover, returns focus to the trigger and calls `onSelect(value)`. Requires the HTML Popover API.

[Props and types](../../src/Menu.tsx)

## Usage

```tsx
import { Menu } from 'netaspid-ui-kit'

export const example = <Menu items={[{ value: 'copy', label: 'Copy' }]}
  onSelect={key => console.log(key)} />
```
