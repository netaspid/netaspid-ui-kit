# UploadProgress

Progress of shipment. `onChange` reports the local control state.

```tsx
import { UploadProgress } from 'netaspid-ui-kit'

export const example = (
  <UploadProgress
    label={"Sending"}
    options={["Catalogue.csv","Accounts.pdf","Acts.zip"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
