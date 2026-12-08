'use client';

import { useEffect, useRef } from 'react';
import { ADMIN_ORIGIN } from '@/lib/live-forms';

/**
 * A form served by the admin app, framed into the site.
 *
 * Mirrors the admin's own embed snippet (lib/applications/forms/embed.ts in
 * Admin-dd-collective): the framed page posts { type: 'dd-form-height', height }
 * whenever its height changes, and we only listen to messages from the admin
 * origin that come from this frame. A plain link sits beneath for anyone whose
 * browser blocks frames.
 */
export function EmbeddedForm({ url, title }: { url: string; title: string }) {
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== ADMIN_ORIGIN) return;
      const data = event.data as { type?: unknown; height?: unknown } | null;
      if (!data || data.type !== 'dd-form-height') return;
      const el = frame.current;
      if (!el || event.source !== el.contentWindow) return;
      el.style.height = `${Math.max(400, Number(data.height) || 0)}px`;
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <div>
      <iframe
        ref={frame}
        src={url}
        title={title}
        style={{
          display: 'block', width: '100%', minHeight: 720, border: 'var(--border-1)',
          borderRadius: 'var(--radius-card)', background: 'var(--surface-card)'
        }}
      />
      <p style={{ margin: '14px 0 0', fontSize: 'var(--fs-meta)', color: 'var(--text-muted)' }}>
        Trouble seeing the form?{' '}
        <a href={url} target="_blank" rel="noopener" style={{ color: 'var(--text-accent)' }}>
          Open the form in a new tab
        </a>
      </p>
    </div>
  );
}
