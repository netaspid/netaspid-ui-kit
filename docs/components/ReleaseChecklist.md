# ReleaseChecklist

Verification of release. `onChange` reports the selected indices in `set`.

```tsx
import { ReleaseChecklist } from 'netaspid-ui-kit'

export const example = (
  <ReleaseChecklist
    label={"Readiness"}
    options={["Tests","Materials","Description"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
