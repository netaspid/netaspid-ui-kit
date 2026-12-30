# Avatar

Supply a name and optionally an image URL, initials or background color. Without an image or explicit initials, the avatar uses the first letters of up to two words in the name. An `onClick()` handler makes the avatar a button.

[Props and types](../../src/Avatar.tsx)

## Usage

```tsx
import { Avatar } from 'netaspid-ui-kit'

export const example = <Avatar name="Anna Belova" onClick={() => console.log('Profile')} />
```
