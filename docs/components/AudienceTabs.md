# AudienceTabs

Personal submission. `onChange` reports the selected index in `i`.

```tsx
import { AudienceTabs } from 'netaspid-ui-kit'

export const example = (
  <AudienceTabs
    label={"For whom?"}
    options={["Teams","Studios","Business"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
