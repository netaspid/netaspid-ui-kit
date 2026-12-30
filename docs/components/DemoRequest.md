# DemoRequest

Application for consultation. `vals` holds the current input values.

```tsx
import { DemoRequest } from 'netaspid-ui-kit'

export const example = (
  <DemoRequest
    label={"Address"}
    options={["Kazan","Moscow","Lipetsk"]}
    onChange={state => console.log(state)}
  />
)
```
