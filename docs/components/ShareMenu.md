# ShareMenu

Share the material. `onChange` reports the selected index in `i`.

```tsx
import { ShareMenu } from 'netaspid-ui-kit'

export const example = (
  <ShareMenu
    label={"Publication"}
    options={["Link","Letter","Code"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
