# Localization

`LocaleProvider` supplies the locale and message dictionary. English keys serve as fallback text. Nested providers override the parent locale.

```tsx
import { LocaleProvider, Password } from 'netaspid-ui-kit'

const messages = { 'Show password': 'Reveal password' }

export function AccountForm() {
  return (
    <LocaleProvider locale="en-GB" messages={messages}>
      <Password label="Password" />
    </LocaleProvider>
  )
}
```

`useLocale()` returns `locale` and `translate(message)`. Keep placeholders such as `{label}` in translated messages.
