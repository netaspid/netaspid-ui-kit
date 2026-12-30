# SkeletonTable

Skeleton table. `onChange` reports the local control state.

```tsx
import { SkeletonTable } from 'netaspid-ui-kit'

export const example = (
  <SkeletonTable
    label={"Order lines"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
