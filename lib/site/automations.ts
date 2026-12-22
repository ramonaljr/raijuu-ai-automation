// What each n8n, Make and Zapier build does, step by step.
// Taken from the process map and workflow file in each build's public repo, so
// every step here exists in the build. Sizes leave out sticky notes.
// Copy rules: plain English, no em-dashes or en-dashes.

import { SOLUTIONS, type Solution } from './automation-solutions';
import { AUTOMATION_BUILDS, type Work } from './content';
import type { ToolName } from './tool-icons';

export type Platform = NonNullable<Work['platform']>;

/** Steps that belong to the workflow itself, not to a connected tool. */
export type StepKind =
  | 'ai'
  | 'alert'
  | 'chat'
  | 'check'
  | 'code'
  | 'edit'
  | 'file'
  | 'form'
  | 'loop'
  | 'search'
  | 'time'
  | 'web'
  | 'webhook';

export type StepIcon = ToolName | StepKind;

export type Stage = {
  title: string;
  steps: readonly (readonly [icon: StepIcon, label: string])[];
};

export type Automation = {
  /** Two or three words for what it does, used where builds are listed. */
  job: string;
  size: string;
  /** Pixel size of the workflow screenshot. */
  canvas: { width: number; height: number };
  stages: readonly Stage[];
};

export const PLATFORMS: readonly { name: Platform; blurb: string }[] = [
  { name: 'n8n', blurb: 'For longer jobs with AI steps, approvals, and many tools in one workflow.' },
  { name: 'Make', blurb: 'For jobs that run on a schedule and send each item down the right path.' },
  { name: 'Zapier', blurb: 'For follow-ups that start the moment a record changes.' },
];

const AUTOMATIONS: Record<string, Automation> = {
  'ai-invoice-processing-approval': {
    job: 'Invoice approval',
    size: '46 nodes',
    canvas: { width: 1442, height: 710 },
    stages: [
      {
        title: 'Receive, skip duplicates',
        steps: [
          ['Gmail', 'New invoice email'],
          ['code', 'Find PDF attachment'],
          ['check', 'Has PDF attachment?'],
          ['file', 'Extract PDF text'],
          ['check', 'Text extracted?'],
          ['edit', 'Create invoice ID'],
          ['Google Sheets', 'Search invoice log'],
          ['check', 'Seen this invoice before?'],
        ],
      },
      {
        title: 'Read and check',
        steps: [
          ['ai', 'AI reads invoice'],
          ['check', 'AI sure of the details?'],
          ['Slack', 'Ask team to check details'],
          ['Google Sheets', 'Search log by invoice number'],
          ['Airtable', 'Find purchase order'],
          ['Airtable', 'Find delivery record'],
          ['code', 'Check invoice and flag issues'],
        ],
      },
      {
        title: 'Approve and post',
        steps: [
          ['check', 'Any issues found?'],
          ['Slack', 'Approve in Slack'],
          ['check', 'Approved?'],
          ['QuickBooks', 'Find QuickBooks vendor'],
          ['check', 'Vendor in QuickBooks?'],
          ['QuickBooks', 'Add bill to QuickBooks'],
          ['Google Sheets', 'Save to invoice log'],
          ['Gmail', 'Mark email as read'],
        ],
      },
      {
        title: 'If something breaks',
        steps: [
          ['alert', 'When workflow fails'],
          ['edit', 'Build error summary'],
          ['Slack', 'Alert the team in Slack'],
          ['Google Sheets', 'Log error to sheet'],
        ],
      },
    ],
  },
  'solar-lead-scoring-follow-up': {
    job: 'Lead scoring and follow-up',
    size: '37 nodes',
    canvas: { width: 1567, height: 572 },
    stages: [
      {
        title: 'Receive and reply fast',
        steps: [
          ['webhook', 'New lead from website form'],
          ['edit', 'Clean up form data'],
          ['check', 'Name and email valid?'],
          ['webhook', 'Reply to the form at once'],
          ['Airtable', 'Find existing lead'],
        ],
      },
      {
        title: 'Read, score and assign',
        steps: [
          ['ai', 'AI reads enquiry'],
          ['code', 'Score and tier lead'],
          ['check', 'Route by lead type'],
          ['Airtable', 'Assign rep'],
          ['Airtable', 'Save lead to Airtable'],
          ['ai', 'AI writes reply email'],
          ['Gmail', 'Email reply to lead'],
          ['Slack', 'Alert rep in Slack'],
          ['Google Sheets', 'Save to lead log'],
        ],
      },
      {
        title: '15-minute follow-up check',
        steps: [
          ['time', 'Every 5 minutes'],
          ['Airtable', 'Look up sales manager'],
          ['Airtable', 'Find overdue leads'],
          ['Airtable', 'Reassign to manager'],
          ['Slack', 'Alert: not followed up'],
          ['Google Sheets', 'Save to escalation log'],
        ],
      },
      {
        title: 'If something breaks',
        steps: [
          ['alert', 'When workflow fails'],
          ['edit', 'Build error summary'],
          ['Slack', 'Alert the team in Slack'],
          ['Google Sheets', 'Save to error log'],
        ],
      },
    ],
  },
  'ai-customer-support-agent': {
    job: 'WhatsApp support agent',
    size: '79 nodes',
    canvas: { width: 1330, height: 896 },
    stages: [
      {
        title: 'Customer sends a WhatsApp',
        steps: [
          ['WhatsApp', 'WhatsApp message in'],
          ['edit', 'New message?'],
          ['edit', 'Join quick messages'],
          ['Google Drive', 'Save photo to Drive'],
          ['edit', 'Prepare message'],
        ],
      },
      {
        title: 'AI answers from store data',
        steps: [
          ['ai', 'AI support agent'],
          ['Airtable', 'Look up order'],
          ['Airtable', 'Check product stock'],
          ['search', 'Search store policies'],
          ['Airtable', 'Save customer details'],
          ['edit', 'Check reply'],
          ['WhatsApp', 'Reply on WhatsApp'],
        ],
      },
      {
        title: 'Refunds and handovers',
        steps: [
          ['webhook', 'Request reaches the team'],
          ['Airtable', 'Verify order'],
          ['edit', 'Apply rules'],
          ['check', 'Route the request'],
          ['Slack', 'Post handover to Slack'],
          ['Airtable', 'Log case'],
        ],
      },
      {
        title: 'A person decides',
        steps: [
          ['Slack', 'Ask team to approve'],
          ['edit', 'Compose customer email'],
          ['Airtable', 'Record decision'],
          ['Gmail', 'Email customer'],
          ['Slack', 'Team reply in thread'],
          ['WhatsApp', 'Send team reply'],
          ['Airtable', 'Close case'],
        ],
      },
      {
        title: 'Logs and daily summary',
        steps: [
          ['Airtable', 'Log conversation'],
          ['alert', 'Alert team on an error'],
          ['time', 'Every day at 17:00'],
          ['Slack', 'Post daily summary'],
          ['Google Drive', 'Reload policy doc'],
        ],
      },
    ],
  },
  'ai-appointment-setter': {
    job: 'Voice booking line',
    size: '50 nodes',
    canvas: { width: 1064, height: 620 },
    stages: [
      {
        title: 'Find free times',
        steps: [
          ['webhook', 'Caller asks for a time'],
          ['code', 'Read the request'],
          ['Google Calendar', 'Read the calendar'],
          ['code', 'List the free times'],
          ['webhook', 'Read times to the caller'],
        ],
      },
      {
        title: 'Book a time',
        steps: [
          ['webhook', 'Caller picks a time'],
          ['check', 'Details provided?'],
          ['code', 'Convert the time zone'],
          ['Google Calendar', 'Check the calendar'],
          ['code', 'Check slot is free'],
          ['check', 'Slot free to book?'],
          ['Google Calendar', 'Create the event'],
          ['webhook', 'Confirm with the caller'],
          ['Airtable', 'Log the booking'],
        ],
      },
      {
        title: 'Move a booking',
        steps: [
          ['webhook', 'Caller wants to move'],
          ['check', 'Details provided?'],
          ['Airtable', 'Find the appointment'],
          ['Google Calendar', 'Check the calendar'],
          ['code', 'Check new time is free'],
          ['check', 'New time free?'],
          ['Google Calendar', 'Move the event'],
          ['Airtable', 'Update the record'],
          ['webhook', 'Confirm with the caller'],
        ],
      },
      {
        title: 'Cancel a booking',
        steps: [
          ['webhook', 'Caller wants to cancel'],
          ['code', 'Read the request'],
          ['check', 'Details provided?'],
          ['Airtable', 'Find the appointment'],
          ['Google Calendar', 'Remove the event'],
          ['Airtable', 'Mark it cancelled'],
          ['webhook', 'Confirm with the caller'],
        ],
      },
      {
        title: 'Log the call',
        steps: [
          ['webhook', 'Call ends'],
          ['edit', 'Collect the call details'],
          ['Airtable', 'Save to Airtable'],
        ],
      },
    ],
  },
  'ai-unpaid-invoice-reminders': {
    job: 'Unpaid invoice reminders',
    size: '45 nodes',
    canvas: { width: 1240, height: 714 },
    stages: [
      {
        title: 'Daily check at 8:00',
        steps: [
          ['time', 'Every day at 8:00'],
          ['QuickBooks', 'Invoices from QuickBooks'],
          ['Pipedrive', 'Customer from Pipedrive'],
          ['PostgreSQL', 'Load reminder history'],
          ['code', 'Decide who to remind'],
          ['check', 'Route by action'],
        ],
      },
      {
        title: 'Write and send',
        steps: [
          ['Slack', 'Alert owner (30+ days)'],
          ['Pipedrive', 'Log final notice'],
          ['ai', 'AI writes reminder'],
          ['Gmail', 'Send the reminder'],
          ['PostgreSQL', 'Save contact made'],
          ['Airtable', 'Update the dashboard'],
        ],
      },
      {
        title: 'Read customer replies',
        steps: [
          ['Gmail', 'New customer reply'],
          ['edit', 'Clean up reply'],
          ['ai', 'AI sorts the reply'],
          ['PostgreSQL', 'Find the invoice'],
          ['check', 'Invoice found?'],
          ['check', 'Route by reply type'],
        ],
      },
      {
        title: 'Act on the reply',
        steps: [
          ['PostgreSQL', 'Stop reminders on a dispute'],
          ['Pipedrive', 'Log dispute in Pipedrive'],
          ['Slack', 'Alert the team in Slack'],
          ['Google Drive', 'Save dispute emails'],
          ['PostgreSQL', 'Save promised date'],
          ['PostgreSQL', 'Log reply'],
          ['Airtable', 'Update the dashboard'],
        ],
      },
      {
        title: 'If something breaks',
        steps: [
          ['alert', 'When workflow fails'],
          ['edit', 'Build error summary'],
          ['Slack', 'Alert the team in Slack'],
          ['PostgreSQL', 'Save to error log'],
        ],
      },
    ],
  },
  'ai-prospecting-apollo': {
    job: 'Sales prospecting',
    size: '37 nodes',
    canvas: { width: 1459, height: 680 },
    stages: [
      {
        title: 'Find and score',
        steps: [
          ['form', 'Prospecting request form'],
          ['edit', 'Clean up request'],
          ['Apollo', 'Search people in Apollo'],
          ['Google Sheets', 'Load known prospects'],
          ['code', 'Shortlist new prospects'],
          ['check', 'Anything to enrich?'],
          ['Apollo', 'Get contact details'],
          ['code', 'Score each lead'],
        ],
      },
      {
        title: 'Research and queue',
        steps: [
          ['web', 'Fetch company website'],
          ['code', 'Prepare website text'],
          ['ai', 'AI researches and drafts email'],
          ['code', 'Set final status'],
          ['Google Sheets', 'Save to prospects sheet'],
          ['code', 'Build review digest'],
          ['Slack', 'Post digest to Slack'],
        ],
      },
      {
        title: 'Approved, into Pipedrive',
        steps: [
          ['time', 'Every 15 minutes'],
          ['Google Sheets', 'Find approved prospects'],
          ['loop', 'Loop over prospects'],
          ['Pipedrive', 'Find or create company'],
          ['Pipedrive', 'Find or create person'],
          ['Pipedrive', 'Create deal'],
          ['Pipedrive', 'Attach research and email'],
          ['Google Sheets', 'Mark as in CRM'],
        ],
      },
      {
        title: 'If something breaks',
        steps: [
          ['alert', 'When workflow fails'],
          ['edit', 'Build error summary'],
          ['Slack', 'Alert the team in Slack'],
        ],
      },
    ],
  },
  'hotel-employee-onboarding': {
    job: 'New hire onboarding',
    size: '54 nodes',
    canvas: { width: 1520, height: 790 },
    stages: [
      {
        title: 'Form and plan',
        steps: [
          ['form', 'New hire intake form'],
          ['edit', 'Clean up details'],
          ['check', 'Details complete?'],
          ['code', 'Generate plan'],
          ['edit', 'One row per task'],
          ['Airtable', 'Save tasks and docs'],
        ],
      },
      {
        title: 'Set everything up',
        steps: [
          ['Google Drive', 'Create Drive folder'],
          ['Airtable', 'Create employee record'],
          ['Google Calendar', 'Book orientation'],
          ['Slack', 'Notify IT and manager'],
          ['Gmail', 'Send welcome email'],
          ['Google Sheets', 'Log the start'],
        ],
      },
      {
        title: 'Document upload',
        steps: [
          ['form', 'Document upload form'],
          ['Google Drive', 'Save to Drive'],
          ['Airtable', 'Mark received'],
          ['Slack', 'Notify HR'],
        ],
      },
      {
        title: 'Daily check at 8:00',
        steps: [
          ['time', 'Every day at 8:00'],
          ['Airtable', 'Find new hires'],
          ['Airtable', 'Missing documents'],
          ['code', 'Decide today’s action'],
          ['check', 'Route by action'],
          ['Gmail', 'Email new hire'],
          ['Slack', 'Remind IT'],
          ['Airtable', 'Mark complete'],
        ],
      },
      {
        title: 'HR assistant',
        steps: [
          ['chat', 'HR assistant chat'],
          ['ai', 'AI answers from policy'],
          ['search', 'Search HR policies'],
        ],
      },
    ],
  },
  'hr-evaluation-assistant': {
    job: 'Job application screening',
    size: '40 nodes',
    canvas: { width: 846, height: 618 },
    stages: [
      {
        title: 'Read and shortlist',
        steps: [
          ['form', 'Application form sent'],
          ['Google Drive', 'Save CV to Google Drive'],
          ['edit', 'Tidy the details'],
          ['Airtable', 'Save applicant to Airtable'],
          ['Google Drive', 'Open the CV'],
          ['file', 'Read the CV text'],
          ['ai', 'AI scores it against the job'],
          ['check', 'Good match?'],
          ['Airtable', 'Shortlist or decline'],
        ],
      },
      {
        title: 'Ask role questions',
        steps: [
          ['ai', 'AI writes role questions'],
          ['form', 'Applicant answers them'],
          ['Airtable', 'Save the answers'],
        ],
      },
      {
        title: 'Invite to interview',
        steps: [
          ['ai', 'AI writes the invite'],
          ['Gmail', 'Send it by Gmail'],
        ],
      },
      {
        title: 'Book the interview',
        steps: [
          ['ai', 'AI proposes a time'],
          ['Google Calendar', 'Read the interviewer’s week'],
          ['code', 'Confirm the time is free'],
          ['Google Calendar', 'Book interview'],
          ['Airtable', 'Update interview schedule'],
        ],
      },
      {
        title: 'Prepare the interviewer',
        steps: [
          ['ai', 'AI writes interview questions'],
          ['Airtable', 'Save to Airtable'],
        ],
      },
    ],
  },
  'order-stock-check': {
    job: 'Order stock check',
    size: '10 modules',
    canvas: { width: 1568, height: 760 },
    stages: [
      {
        title: 'Find new orders',
        steps: [
          ['time', 'Every 15 minutes'],
          ['Google Sheets', 'Search orders marked new'],
          ['Google Sheets', 'Look up stock for the SKU'],
        ],
      },
      {
        title: 'Route by stock',
        steps: [
          ['check', 'Router checks each order'],
          ['check', 'Enough stock?'],
          ['check', 'Not enough stock?'],
        ],
      },
      {
        title: 'Confirm the order',
        steps: [
          ['Google Sheets', 'Reserve stock'],
          ['Google Sheets', 'Mark order confirmed'],
          ['Gmail', 'Email order confirmation'],
        ],
      },
      {
        title: 'Flag low stock',
        steps: [
          ['check', 'Below reorder level?'],
          ['Slack', 'Alert operations in Slack'],
        ],
      },
      {
        title: 'Hold short orders',
        steps: [
          ['Google Sheets', 'Put order on hold'],
          ['Gmail', 'Email customer about the delay'],
          ['Slack', 'Alert operations in Slack'],
        ],
      },
    ],
  },
  'gmail-attachment-filing': {
    job: 'Email attachment filing',
    size: '8 modules',
    canvas: { width: 1568, height: 627 },
    stages: [
      {
        title: 'Find new attachments',
        steps: [
          ['time', 'Every 15 minutes'],
          ['Gmail', 'Watch emails labelled To File'],
          ['Gmail', 'List attachments'],
          ['check', 'Keep real attachments'],
        ],
      },
      {
        title: 'Name it with AI',
        steps: [
          ['Gemini', 'Upload file to Gemini'],
          ['Gemini', 'Gemini names the file'],
        ],
      },
      {
        title: 'File and log',
        steps: [
          ['Google Drive', 'Upload to Drive folder'],
          ['Google Sheets', 'Add row to Sheets log'],
        ],
      },
      {
        title: 'Confirm once',
        steps: [
          ['edit', 'Gather new file names'],
          ['check', 'Any files saved?'],
          ['Gmail', 'Send receipt to sender'],
        ],
      },
      {
        title: 'If something breaks',
        steps: [
          ['alert', 'Gemini or Drive step fails'],
          ['time', 'Wait 15 minutes'],
          ['edit', 'Retry up to 3 times'],
        ],
      },
    ],
  },
  'airtable-crm-lead-engagement': {
    job: 'Client pipeline emails',
    size: '58 steps',
    canvas: { width: 1926, height: 1182 },
    stages: [
      {
        title: 'Catch the stage change',
        steps: [
          ['Airtable', 'Card changes in Airtable'],
          ['check', 'Stage not yet handled?'],
          ['Airtable', 'Claim the stage'],
          ['edit', 'Set greeting and owner'],
          ['check', 'Split into paths by stage'],
          ['edit', 'No email? Log it'],
        ],
      },
      {
        title: 'Ready to start',
        steps: [
          ['Google Drive', 'Create client Drive folder'],
          ['Airtable', 'Create social media content task'],
          ['Airtable', 'Save folder link and log'],
        ],
      },
      {
        title: 'No reply or quoted',
        steps: [
          ['Gmail', 'Send follow-up email'],
          ['edit', 'Log follow-up'],
          ['time', 'Wait 2 days'],
          ['Airtable', 'Recheck lead stage'],
          ['check', 'Still the same stage?'],
          ['Gmail', 'Send nudge email'],
          ['edit', 'Log second follow-up'],
        ],
      },
      {
        title: 'Approved or paid',
        steps: [
          ['ai', 'AI writes welcome email'],
          ['Gmail', 'Send welcome email'],
          ['ai', 'AI writes thank-you email'],
          ['Gmail', 'Send thank-you email'],
          ['edit', 'Log each email'],
        ],
      },
      {
        title: 'If something breaks',
        steps: [
          ['alert', 'Folder or email step fails'],
          ['time', 'Wait 15 minutes'],
          ['edit', 'Retry once'],
          ['edit', 'Log it as sent on retry'],
          ['Gmail', 'Still failing? Alert by email'],
        ],
      },
    ],
  },
};

export const getAutomation = (slug: string): Automation | undefined => AUTOMATIONS[slug];

export type AutomationBuild = Work & { platform: Platform; automation: Automation; solution: Solution };

/** Every automation build joined to its steps and the problems it solves. A build missing either is left out. */
export const SHOWCASE_BUILDS: readonly AutomationBuild[] = AUTOMATION_BUILDS.flatMap((w) => {
  const automation = AUTOMATIONS[w.slug];
  const solution = SOLUTIONS[w.slug];
  return w.platform && automation && solution ? [{ ...w, platform: w.platform, automation, solution }] : [];
});
