# LanguageBar

Keyboard language. `onChange` reports the selected index in `i`.

```tsx
import { LanguageBar } from 'netaspid-ui-kit'

export const example = (
  <LanguageBar
    label={"Layout"}
    options={["Russ","ENG","DEU"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
