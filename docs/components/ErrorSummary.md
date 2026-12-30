# ErrorSummary

Summary of errors. `onChange` reports the local control state.

```tsx
import { ErrorSummary } from 'netaspid-ui-kit'

export const example = (
  <ErrorSummary
    label={"Overruled 2 lineage"}
    options={["Name required","ID required"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
