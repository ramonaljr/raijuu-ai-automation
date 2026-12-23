// What one run of each build does, in order, shown on its card.
// The timed ones are real test runs from 20 Dec 2026, read from the run's own
// history: "t" is how many seconds after the trigger that step finished. Builds
// that could not be re-run that day have no times. Never invent one.

export type RunLog = {
  steps: readonly { label: string; t?: number }[];
  /** ISO date of the test run. Left out when the steps are not timed. */
  ranOn?: string;
  /** Seconds from the trigger to the last step. */
  total?: number;
  /** What the run handled, for example "3 orders". */
  scope?: string;
};

export const RUN_LOGS: Record<string, RunLog> = {
  'solar-lead-scoring-follow-up': {
    ranOn: '2026-12-20',
    total: 21.3,
    scope: '1 inquiry',
    steps: [
      { t: 0.2, label: 'Inquiry in, instant reply' },
      { t: 3.0, label: 'Checked for an existing lead' },
      { t: 10.1, label: 'Read by AI, scored by the rules' },
      { t: 11.2, label: 'Rep assigned' },
      { t: 16.9, label: 'Personal reply sent, rep alerted' },
    ],
  },
  'hotel-employee-onboarding': {
    ranOn: '2026-12-20',
    total: 30.4,
    scope: '1 new hire',
    steps: [
      { t: 0.1, label: 'Plan built for the role' },
      { t: 4.6, label: 'Folder and employee record made' },
      { t: 6.4, label: 'Orientation booked, IT told' },
      { t: 7.1, label: 'Welcome email sent' },
      { t: 30.4, label: 'Tasks and document checklist saved' },
    ],
  },
  'ai-unpaid-invoice-reminders': {
    ranOn: '2026-12-20',
    total: 77.2,
    scope: '15 reminders',
    steps: [
      { t: 5.9, label: 'Unpaid invoices from QuickBooks' },
      { t: 9.5, label: 'Policy decided who to remind' },
      { t: 14.2, label: 'Owner warned before a final notice' },
      { t: 45.4, label: 'Each email written by AI' },
      { t: 57.3, label: 'Sent and recorded' },
    ],
  },
  'ai-prospecting-apollo': {
    ranOn: '2026-12-20',
    total: 12.8,
    scope: '1 prospect',
    steps: [
      { t: 2.4, label: 'Known prospects skipped' },
      { t: 2.9, label: 'Company website read' },
      { t: 9.6, label: 'Researched, email drafted by AI' },
      { t: 12.4, label: 'Added to the review sheet' },
      { t: 12.8, label: 'Review digest in Slack' },
    ],
  },
  'ai-customer-support-agent': {
    ranOn: '2026-12-20',
    total: 12.0,
    scope: '1 message',
    steps: [
      { t: 1.2, label: 'Checked for an open handover' },
      { t: 5.5, label: 'Customer details saved' },
      { t: 8.7, label: 'Order looked up' },
      { t: 10.8, label: 'Answer written' },
      { t: 12.0, label: 'Sent and logged' },
    ],
  },
  'order-stock-check': {
    ranOn: '2026-12-20',
    total: 1.5,
    scope: '3 orders',
    steps: [
      { t: 0.5, label: 'New orders read' },
      { t: 0.7, label: 'Stock looked up' },
      { t: 0.9, label: 'Reserved, or put on hold' },
      { t: 1.4, label: 'Customers emailed' },
      { t: 1.5, label: 'Operations alerted in Slack' },
    ],
  },
  'ai-invoice-processing-approval': {
    steps: [
      { label: 'Invoice email in' },
      { label: 'Duplicate check, read by AI' },
      { label: 'Matched to PO and delivery' },
      { label: 'Approved in Slack by a person' },
      { label: 'Bill added to QuickBooks' },
    ],
  },
  'hr-evaluation-assistant': {
    steps: [
      { label: 'Application in, CV filed' },
      { label: 'Scored against the role' },
      { label: 'Shortlisted or declined' },
      { label: 'Personal invite sent' },
      { label: 'Interview booked' },
    ],
  },
  'ai-appointment-setter': {
    steps: [
      { label: 'Caller asks for a time' },
      { label: 'Calendar checked' },
      { label: 'Booked, moved or cancelled' },
      { label: 'Confirmed on the call' },
      { label: 'Result saved in Airtable' },
    ],
  },
  'gmail-attachment-filing': {
    steps: [
      { label: 'Email labeled To File' },
      { label: 'Real attachments kept' },
      { label: 'Each file named by AI' },
      { label: 'Filed in Drive, logged' },
      { label: 'Receipt to the sender' },
    ],
  },
  'airtable-crm-lead-engagement': {
    steps: [
      { label: 'Client card changes stage' },
      { label: 'Only new stages pass' },
      { label: 'Stage claimed once' },
      { label: 'Folder, emails or nudge' },
      { label: 'Failed steps retried, then alert' },
    ],
  },
};

/** 2026-12-20 becomes "20 Dec 2026". */
export const runDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
