# PowerMenu

Conclusion of session. `onChange` reports the selected index in `i`.

```tsx
import { PowerMenu } from 'netaspid-ui-kit'

export const example = (
  <PowerMenu
    label={"Storage system"}
    options={["Sleep","Restarting","Complete"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
