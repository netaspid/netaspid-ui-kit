# AvatarGroup

A stack of avatars. `onChange` reports the selected index in `i`.

```tsx
import { AvatarGroup } from 'netaspid-ui-kit'

export const example = (
  <AvatarGroup
    label={"In the project"}
    options={["Anna Belova","Ilya Mironov","Lev Orlov","Mira Lee"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
