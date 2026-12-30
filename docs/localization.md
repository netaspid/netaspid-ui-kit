# Localization

Wrap the application or a subtree in `LocaleProvider`. English messages are the dictionary keys. Missing translations fall back to English. A nearer provider takes precedence. Pass a stable dictionary object to avoid unnecessary renders.

```tsx
import { LocaleProvider, Password, type Messages } from 'netaspid-ui-kit'

const messages: Messages = {
  'Show password': 'Reveal password',
  'Hide password': 'Conceal password',
}

export function AccountForm() {
  return (
    <LocaleProvider locale="en-GB" messages={messages}>
      <Password label="Password" />
    </LocaleProvider>
  )
}
```

The example values illustrate translations supplied by an application. Built-in controls read their messages from context. Labels, options, profiles and other content supplied by the application remain under its control. Use `useLocale()` to access `locale` and `translate(message)` in your own components. In messages such as `Remove tag {label}`, preserve the placeholder when translating. Set the page language on the application's `html` element.
