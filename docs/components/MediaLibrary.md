# MediaLibrary

Mediatheque. `onChange` reports the local control state.

```tsx
import { MediaLibrary } from 'netaspid-ui-kit'

export const example = (
  <MediaLibrary
    label={"Materials"}
    options={["image","article","broadcast"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
