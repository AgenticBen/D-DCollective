import type { Metadata } from 'next';
import { ApplicationsClosed } from '@/components/applications-closed';
import { InvestmentForm } from './investment-form';

export const metadata: Metadata = { title: 'Investment survey · D+D Collective' };

export default function InvestmentSurveyPage() {
  return (
    <InvestmentForm
      closedNotice={
        <ApplicationsClosed what="Investment surveys">
          <p style={{ margin: 0 }}>
            You are welcome to read the questions below, so you know what we will ask. The survey cannot send
            your answers yet, so please do not fill it in.
          </p>
        </ApplicationsClosed>
      }
    />
  );
}
