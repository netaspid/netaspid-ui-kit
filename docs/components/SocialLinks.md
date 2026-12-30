# SocialLinks

Social references. `onChange` reports the local control state.

```tsx
import { SocialLinks } from 'netaspid-ui-kit'

export const example = (
  <SocialLinks
    label={"Share"}
    options={["globe","chat","mail"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
