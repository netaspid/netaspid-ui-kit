# VersionPicker

Choice of editorial selection. `onChange` reports the selected index in `i`.

```tsx
import { VersionPicker } from 'netaspid-ui-kit'

export const example = (
  <VersionPicker
    label={"File"}
    options={["v1.3","v1.2","v1.1"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
