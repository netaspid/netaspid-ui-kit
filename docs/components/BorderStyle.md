# BorderStyle

Contour style. `onChange` reports the local control state.

```tsx
import { BorderStyle } from 'netaspid-ui-kit'

export const example = (
  <BorderStyle
    label={"Flooding"}
    options={["solid","dashed","dotted"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
