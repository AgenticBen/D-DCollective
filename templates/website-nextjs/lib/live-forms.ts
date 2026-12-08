/**
 * Which application forms are open, read from the D+D admin app.
 *
 * The forms themselves live in the admin app (admin.ddcollective.org) and are
 * framed into this site. The admin publishes the live list at
 * /api/forms/live as { forms: [{ slug, name, kind, url }] }. The grant
 * application is invite-only and never listed there.
 *
 * Any failure (timeout, bad status, unexpected shape) returns null, and the
 * pages show the "not open right now" state instead of a broken frame.
 */

/** Where the admin app answers. Also the only origin the embed listens to. */
export const ADMIN_ORIGIN = 'https://admin.ddcollective.org';

const FEED_URL = `${ADMIN_ORIGIN}/api/forms/live`;
const TIMEOUT_MS = 3000;

export type LiveFormKind = 'screener' | 'scholarship';

export type LiveForm = {
  slug: string;
  name: string;
  kind: LiveFormKind;
  url: string;
};

/** Only ever frame a page served by the admin app itself. */
function isAdminUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  try {
    return new URL(value).origin === ADMIN_ORIGIN;
  } catch {
    return false;
  }
}

function toLiveForm(row: unknown): LiveForm | null {
  if (!row || typeof row !== 'object') return null;
  const { slug, name, kind, url } = row as Record<string, unknown>;
  if (typeof slug !== 'string' || !slug) return null;
  if (typeof name !== 'string' || !name) return null;
  if (kind !== 'screener' && kind !== 'scholarship') return null;
  if (!isAdminUrl(url)) return null;
  return { slug, name, kind, url };
}

/** The open forms, or null when the feed could not be read. */
export async function getLiveForms(): Promise<LiveForm[] | null> {
  try {
    const response = await fetch(FEED_URL, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) return null;
    const body = (await response.json()) as { forms?: unknown };
    if (!Array.isArray(body.forms)) return null;
    return body.forms.map(toLiveForm).filter((f): f is LiveForm => f !== null);
  } catch {
    return null;
  }
}

/** The open grant screener, if there is one. */
export async function getLiveScreener(): Promise<LiveForm | null> {
  const forms = await getLiveForms();
  return forms?.find((f) => f.kind === 'screener') ?? null;
}
