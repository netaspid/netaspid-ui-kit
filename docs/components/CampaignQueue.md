# CampaignQueue

Newsletters. `onChange` reports the local control state.

```tsx
import { CampaignQueue } from 'netaspid-ui-kit'

export const example = (
  <CampaignQueue
    label={"Campaigns"}
    options={["Launch","Seminar","Promo"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
