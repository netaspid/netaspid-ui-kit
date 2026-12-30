# FeatureTabs

Opportunity sections. `onChange` reports the local control state.

```tsx
import { FeatureTabs } from 'netaspid-ui-kit'

export const example = (
  <FeatureTabs
    label={"Platform"}
    options={["Assembly","Launch","Analysis"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
