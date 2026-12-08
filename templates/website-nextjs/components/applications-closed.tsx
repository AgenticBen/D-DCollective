import { ButtonLink, Card } from '@/components/ds';

/**
 * Shown wherever a survey is not taking answers: no screener is live in the
 * admin app, the feed could not be read, or the survey has no backend yet.
 *
 * CONTACT_EMAIL (server env, optional) adds a plain email link. The site has no
 * public address yet, so without it we point people to the person they know
 * and to the gatherings.
 */
export function ApplicationsClosed({ what, children }: { what: string; children?: React.ReactNode }) {
  const email = process.env.CONTACT_EMAIL;
  return (
    <Card title={`${what} are not open right now`}>
      <div style={{ fontSize: 'var(--fs-tile)', color: 'var(--text-body)', maxWidth: 'var(--measure-lede)' }}>
        {children ?? <p style={{ margin: 0 }}>When they open again, the survey will be on this page.</p>}
        <p style={{ margin: '12px 0 0' }}>
          In the meantime we would still like to hear from you. If you already know one of us, write to that
          person. Our partners have never needed a form.
          {email ? (
            <>
              {' '}You can also write to us at{' '}
              <a href={`mailto:${email}`} style={{ color: 'var(--text-accent)' }}>{email}</a>.
            </>
          ) : null}
        </p>
      </div>
      <p style={{ margin: '18px 0 0' }}>
        <ButtonLink href="/gather" variant="secondary" size="sm">Come to a gathering</ButtonLink>
      </p>
    </Card>
  );
}
