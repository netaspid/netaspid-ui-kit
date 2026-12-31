# Changelog

## 1.0.0

### Breaking changes

- Composite views now render with React in the page and on the server. Selectors targeting a shadow root need updating.
- Application data, callbacks and controlled values replace the shared widget state and command strings. Supply real records, prices, series and workflow options.
- Data views use stable IDs. A grid edit is a proposal to the data owner.
- Domain selections use activeId and typed detail. Domain workflows use named records and reservations.
- Workspace profiles now include IDs and names. Dashboard layout data is separate from application panel content. Storage pools and device slots use application IDs and capacity values.
- Use children for visually hidden content and focus groups. Skip links take a destination fragment. Plain command buttons use onClick. Upload progress takes byte counts and per-file actions.
- Checkout waits for an application order handler. An aborted or failed order can be retried.

### Fixes

- Autocomplete accepts input directly. Select and MultiSelect keep their button triggers and separate search fields. Escape restores the last accepted label.
- Account displays the supplied name and notification flag and emits the complete edit.
- Tooltip can describe an existing button. Choice controls preserve keyboard input during composition.
- Icons render as SVG geometry without parsing a sprite. An isolated button import no longer brings in the catalog.

### Updating an application

- To control an account form, pass `<Account value={account} onChange={setAccount} />`. Keep both `name` and `notifications` in the account object.
- For city search, use `<Autocomplete label="City" options={cities} onInputChange={setQuery} onChange={setCityId} />`. The query is editable text. The selected ID only changes when the user confirms an option.

See the [migration guide](docs/migration.md) for examples and the per-component reference.
