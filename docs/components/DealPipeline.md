# DealPipeline

Stages of transaction. `onChange` reports the local control state.

```tsx
import { DealPipeline } from 'netaspid-ui-kit'

export const example = (
  <DealPipeline
    label={"Request 106"}
    options={["Lead","Meeting","Offer"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
