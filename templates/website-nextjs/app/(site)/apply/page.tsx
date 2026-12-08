export const revalidate = 60;

import type { Metadata } from 'next';
import { ButtonLink, Card, Note, SectionHeader } from '@/components/ds';
import { NextPage } from '@/components/next-page';
import { getLiveScreener } from '@/lib/live-forms';

export const metadata: Metadata = { title: 'Connect · D+D Collective' };

type Door = { term: string; body: string; cta: string; href: string; open: boolean };

/** The grant door follows the admin app: open only while a screener is live there. */
function doorsFor(grantSurveyOpen: boolean): Door[] {
  return [
    grantSurveyOpen
      ? {
          term: 'Potential grantees',
          body:
            'A conversation first. We have always funded through relationship, so the survey is a short gate before that conversation. It is not an application.',
          cta: 'Open the grant survey',
          href: '/apply/grants',
          open: true
        }
      : {
          term: 'Potential grantees',
          body:
            'Grant applications are not open right now. We have always funded through relationship, so if you already know one of us, write to that person.',
          cta: 'More about grants',
          href: '/apply/grants',
          open: false
        },
    {
      term: 'Potential investors',
      body:
        'Founders and fund managers raising capital. The investment survey is not taking answers yet, but you can read the questions now. If you would like to invest alongside us, please just write to us.',
      cta: 'Read the investment survey',
      href: '/apply/investment',
      open: false
    }
  ];
}

export default async function ApplyPage() {
  const doors = doorsFor((await getLiveScreener()) !== null);
  return (
    <div className="mx-auto max-w-container px-7 pb-20 pt-14">
      <SectionHeader
        level={1}
        eyebrow="Connect"
        title="Join a conversation"
        lede="Each survey has its own page so you can take your time or send the link to a colleague. A survey is a first gate before a conversation, and you will hear back only if there is a fit."
      />

      <div style={{ display: 'grid', gap: 'var(--gap-cols)', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>
        {doors.map((d) => (
          <Card key={d.term} title={d.term}>
            <p style={{ margin: '0 0 18px', fontSize: 'var(--fs-tile)', color: 'var(--text-body)' }}>{d.body}</p>
            <ButtonLink href={d.href} variant={d.open ? 'primary' : 'secondary'}>{d.cta}</ButtonLink>
          </Card>
        ))}
      </div>

      <div style={{ marginTop: 'var(--section-gap)', display: 'grid', gap: 'var(--gap-cols)', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>
        <Card title="Women investors &amp; donors">
          <p style={{ margin: '0 0 18px', fontSize: 'var(--fs-tile)', color: 'var(--text-body)' }}>
            A seat at the table, with book discussions and dinners on generosity, redemptive investing, and
            authority and vulnerability with respect to money. No form for this one; ask and we will talk.
          </p>
          <ButtonLink href="/gather" variant="secondary" size="sm">Request an invitation</ButtonLink>
        </Card>
        <Card title="Long-standing partners">
          <p style={{ margin: 0, fontSize: 'var(--fs-tile)', color: 'var(--text-body)' }}>
            Skip both surveys. If you already know us, just write to the person you know. Our partners have never gone
            through a form and do not need to start now.
          </p>
        </Card>
      </div>

      <div className="mt-9">
        <Note label="What to expect:">
          We read everything that comes in and reply where there is a fit. No reply is usually a question of
          geography, stage or timing rather than the quality of the work.
        </Note>
      </div>

      <NextPage href="/how-we-work" label="How we work" hint="Before you start" />
    </div>
  );
}
