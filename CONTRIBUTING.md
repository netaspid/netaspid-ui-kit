# Component development

Run npm ci with Node 24. Install Chromium, Firefox and WebKit with npx playwright install. Run npm run verify:release in a full clone. The check reads the original public exports from Git, builds an archive and installs it into separate Node and browser projects. Set VERIFY_DIR to choose a directory outside the checkout for the temporary projects.

## Module boundaries

The package entry in `src/index.ts` re-exports each module's public names. Within the library, import the source file directly. A module may depend on its own files and earlier rows of this table.

| Layer | Responsibility |
| --- | --- |
| `hooks`, `locale` | Shared React state, form reset, request lifetime and translation |
| `base` | Buttons, native inputs, selection, icons and display elements |
| `controls`, `records`, `sections` | Composed controls, data views and page sections |
| `navigation`, `equipment`, `charts`, `domain` | Navigation, device operations, plots and domain compositions |
| `panels` | Editors and layouts |
| `scenes` | Application workflows |

Keep component props and other contracts in the module's `types.ts` and import them with `import type`. Views in `.tsx` compose components, map data to markup and connect events to actions. Keep calculations and validation in plain TypeScript functions. Put state, transitions, effects and event handlers in hooks next to the views. Share hooks across modules only when the behavior matches.

React owns the rendered tree. Derive navigation from the items and use refs for focus, measurement and native controls such as modal dialogs. Clean up subscriptions and observers in the hook that creates them. The architecture check rejects direct state and effect hooks in views, inline blocks in event attributes, DOM queries and imperative HTML rendering.

For example, `base/selection/Autocomplete.tsx` owns its editable input. `Select.tsx` and `MultiSelect.tsx` share a button and search panel in `ChoiceField.tsx`. Filtering and keyboard behavior live in `useOptions.ts`. The selection styles sit in the same folder and load through `src/styles.css`.

For a section, start in `src/sections/Account.tsx`. For AccountIdentity follow the named export in `src/domain/index.ts` to Identity in `Records.tsx`. CheckoutFlow renders the cart in `src/scenes/CheckoutFlow.tsx`. Its hook in `src/scenes/useCheckout.ts` owns the draft and order lifecycle. The pure function in `src/scenes/order.ts` calculates amounts and validates the data.

## Adding a component

For a new field, define its props in `src/base/fields/types.ts`, compose Field or Input, and place styles in `src/base/fields/styles.css`. Preserve the native ref, label, validation and form behavior. Add explicit exports in `src/base/index.ts`, a compilable reference example and interaction tests. Keep the migration guide and API checks in sync. Cover server rendering, keyboard interaction, rejected controlled changes, reset and two independent instances.
