# ErrorBudget

Error budget. `vals` holds the current input values.

```tsx
import { ErrorBudget } from 'netaspid-ui-kit'

export const example = (
  <ErrorBudget
    label={"Residue"}
    options={["31","%"]}
    onChange={state => console.log(state)}
  />
)
```
