import { type ReactNode } from 'react'
import { Button } from '../base/actions/Button'
import { useValue } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import type {
  AppShellProps,
  Navigation,
  Node,
  PaginationProps,
  TopBarProps,
  TreeNavigationProps,
} from './types'
import { useTabs } from './useTabs'

export function Tabs(props: Navigation) {
  const { id, active, bind, change } = useTabs(props)
  return (
    <div className="ns-stack">
      <div className="ns-row" role="tablist" aria-label={props.label}>
        {props.items.map((item, index) => (
          <Button
            key={item.id}
            id={id + '-tab' + index}
            role="tab"
            {...bind(item)}
            tabIndex={active === index ? 0 : -1}
            aria-controls={id + '-panel' + index}
            aria-selected={active === index}
            variant={active === index ? 'primary' : 'secondary'}
            onClick={() => change(item.id)}
          >
            {item.label}
          </Button>
        ))}
      </div>
      {props.items.map((item, index) => (
        <div
          key={item.id}
          id={id + '-panel' + index}
          role="tabpanel"
          aria-labelledby={id + '-tab' + index}
          tabIndex={0}
          hidden={active !== index}
        >
          {item.content}
        </div>
      ))}
    </div>
  )
}

export function Sidebar(props: Navigation) {
  const [selected, change] = useValue(props, '')
  return (
    <nav className="ns-stack" aria-label={props.label}>
      {props.items.map((item) => (
        <Button
          variant="ghost"
          aria-current={selected === item.id ? 'page' : undefined}
          key={item.id}
          onClick={() => change(item.id)}
        >
          {item.label}
        </Button>
      ))}
    </nav>
  )
}

export function Breadcrumbs(props: Navigation) {
  const [selected, change] = useValue(props, props.items.at(-1)?.id ?? '')
  return (
    <nav aria-label={props.label}>
      <ol className="ns-row">
        {props.items.map((item) => (
          <li key={item.id}>
            <Button
              variant="ghost"
              aria-current={selected === item.id ? 'page' : undefined}
              onClick={() => change(item.id)}
            >
              {item.label}
            </Button>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function TopBar({ label, children }: TopBarProps) {
  return (
    <header className="ns-row">
      <strong>{label}</strong>
      {children}
    </header>
  )
}

export function AppShell({ label, items, children, ...props }: AppShellProps) {
  return (
    <section className="ns-panel">
      <TopBar label={label}>{children}</TopBar>
      <Tabs {...props} label={label} items={items} />
    </section>
  )
}

export function Pagination({ label, pages, ...props }: PaginationProps) {
  const [page, change] = useValue(props, 1)
  const { translate: t } = useLocale()
  return (
    <nav className="ns-row" aria-label={label}>
      <Button disabled={page <= 1} onClick={() => change(page - 1)}>
        {t('Previous')}
      </Button>
      <output>
        {pages > 0 ? page : 0} / {pages}
      </output>
      <Button disabled={page >= pages} onClick={() => change(page + 1)}>
        {t('Next')}
      </Button>
    </nav>
  )
}

export function TreeNavigation({ label, items, ...props }: TreeNavigationProps) {
  const [active, change] = useValue(props, '')
  function group(nodes: readonly Node[]): ReactNode {
    return (
      <ul>
        {nodes.map((item) => (
          <li key={item.id}>
            <Button variant="ghost" aria-current={active === item.id} onClick={() => change(item.id)}>
              {item.label}
            </Button>
            {item.children?.length ? (
              <details>
                <summary>
                  {item.label} ({item.children.length})
                </summary>
                {group(item.children)}
              </details>
            ) : null}
          </li>
        ))}
      </ul>
    )
  }
  return (
    <nav className="ns-panel" aria-label={label}>
      {group(items)}
    </nav>
  )
}
