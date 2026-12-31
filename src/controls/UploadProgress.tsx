import { Button } from '../base/actions/Button'
import { Progress } from '../base/display/Progress'
import { useLocale } from '../locale/useLocale'
import type { UploadProgressProps } from './types'
import { invalidUploads } from './validation'

export function UploadProgress({ label, files, onCancel, onRetry }: UploadProgressProps) {
  const { translate: t, locale } = useLocale()
  if (invalidUploads(files)) return <span role="alert">{t('Invalid upload data')}</span>
  return (
    <section className="ns-panel" aria-label={label}>
      <strong>{label}</strong>
      {!files.length && t('No files')}
      {files.map((file) => (
        <div key={file.id} className="ns-stack">
          <Progress value={file.total ? file.bytes : 1} max={file.total || 1} label={file.name} />
          <div className="ns-row">
            {file.bytes.toLocaleString(locale)} / {file.total.toLocaleString(locale)} {t('bytes')}
            {file.failed ? (
              <>
                <span role="alert">{t('Upload failed')}</span>
                {onRetry && <Button onClick={() => onRetry(file.id)}>{t('Retry')}</Button>}
              </>
            ) : (
              onCancel &&
              file.bytes < file.total && (
                <Button variant="secondary" onClick={() => onCancel(file.id)}>
                  {t('Cancel')}
                </Button>
              )
            )}
          </div>
        </div>
      ))}
    </section>
  )
}
