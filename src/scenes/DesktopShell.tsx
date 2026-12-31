import { Button } from '../base/actions/Button'
import { useLocale } from '../locale/useLocale'
import { WindowFrame } from '../sections/Content'
import type { DesktopShellProps } from './types'
import { useDesktopShell } from './useDesktopShell'

export function DesktopShell(props: DesktopShellProps) {
  const { apps } = props
  const { opened, open, close } = useDesktopShell(props)
  const { translate: t } = useLocale()
  return (
    <section className="ns-panel">
      <nav className="ns-row" aria-label={t('Applications')}>
        {apps.map((app) => (
          <Button key={app.id} aria-pressed={opened.includes(app.id)} onClick={() => open(app)}>
            {app.name}
          </Button>
        ))}
      </nav>
      <div className="ns-grid">
        {opened.map((id) => {
          const app = apps.find((item) => item.id === id)
          return (
            app && (
              <WindowFrame key={id} label={app.name} onClose={() => close(id)}>
                {app.content}
              </WindowFrame>
            )
          )
        })}
      </div>
    </section>
  )
}
