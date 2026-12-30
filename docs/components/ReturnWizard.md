# ReturnWizard

Return of purchase. `vals` holds the current input values.

```tsx
import { ReturnWizard } from 'netaspid-ui-kit'

export const example = (
  <ReturnWizard
    label={"Order 21"}
    options={["Goods","Reason","Request"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
