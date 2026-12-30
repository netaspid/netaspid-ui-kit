# LogoCloud

Network of partners. `onChange` reports the local control state.

```tsx
import { LogoCloud } from 'netaspid-ui-kit'

export const example = (
  <LogoCloud
    label={"Partners"}
    options={["layers","bolt","box-stack","cloud"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
