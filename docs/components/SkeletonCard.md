# SkeletonCard

Skeleton cards. `onChange` reports the local control state.

```tsx
import { SkeletonCard } from 'netaspid-ui-kit'

export const example = (
  <SkeletonCard
    label={"Profile of author"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
