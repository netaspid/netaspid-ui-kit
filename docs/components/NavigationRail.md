# NavigationRail

Narrow menu. `onChange` reports the selected index in `i`.

```tsx
import { NavigationRail } from 'netaspid-ui-kit'

export const example = (
  <NavigationRail
    label={"Sections"}
    options={["home","folder","users","settings"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
