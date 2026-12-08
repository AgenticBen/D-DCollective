export const revalidate = 60;

import type { Metadata } from 'next';
import { FormHeader } from '@/components/form-shell';
import { EmbeddedForm } from '@/components/embedded-form';
import { ApplicationsClosed } from '@/components/applications-closed';
import { getLiveScreener } from '@/lib/live-forms';

export const metadata: Metadata = { title: 'Grant survey · D+D Collective' };

/**
 * The grant screener is built and run in the D+D admin app. This page asks the
 * admin which screener is live and frames it. With none live, or if the admin
 * cannot be reached, it says so plainly.
 */
export default async function GrantSurveyPage() {
  const screener = await getLiveScreener();

  return (
    <>
      <FormHeader
        eyebrow="Grant survey"
        title="Grant screening"
        lede={
          screener
            ? 'A few short answers. This is a first gate before a conversation, and you will hear back only if there is a fit.'
            : 'We have always funded through relationship. This short survey is a first gate before a conversation with us.'
        }
      />
      <section className="mx-auto w-full max-w-[820px] px-7 pb-20">
        {screener ? (
          <EmbeddedForm url={screener.url} title={screener.name} />
        ) : (
          <ApplicationsClosed what="Grant applications" />
        )}
      </section>
    </>
  );
}
