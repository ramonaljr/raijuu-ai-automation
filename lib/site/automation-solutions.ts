// The problems each n8n, Make and Zapier build solves, and how it solves them.
// Based on Ramon's case studies at ramonvallejera.com/case-study/<slug>, and
// checked against the steps in automations.ts. The builds are for sample
// businesses, so describe what the workflow does, never client results.
// Copy rules: plain English, no em-dashes or en-dashes.

export type Fix = {
  /** The problem in a few words. */
  name: string;
  /** What goes wrong while the job is done by hand. */
  problem: string;
  /** What the workflow does about it. */
  fix: string;
};

export type Solution = {
  /** How the job runs before the workflow. */
  situation: string;
  /** What the workflow does about it, in one sentence. */
  approach: string;
  fixes: readonly Fix[];
  /** What is true once it is running. */
  result: string;
};

export const SOLUTIONS: Record<string, Solution> = {
  'ai-invoice-processing-approval': {
    situation: 'Supplier invoices arrive by email, and someone has to check each one by hand before it can be paid.',
    approach: 'AI reads each invoice, fixed rules check it against your records, and a person approves it in Slack.',
    fixes: [
      {
        name: 'Checking by hand',
        problem: 'Every invoice is compared line by line with the purchase order and delivery record.',
        fix: 'AI reads the invoice, then fixed rules compare it with both records and flag anything that does not match.',
      },
      {
        name: 'Paying twice',
        problem: 'The same invoice sent in a second email can be paid again.',
        fix: 'It looks for duplicates before the AI reads the invoice, and again by vendor and invoice number.',
      },
      {
        name: 'Overpaying on progress claims',
        problem: 'It is easy to pay past the contract value, skip retention, or miss a lien waiver.',
        fix: 'It checks all three, then posts only the amount due after retention.',
      },
      {
        name: 'Slow sign-off',
        problem: 'Approvals stall, and there is no single record of what was paid or rejected.',
        fix: 'The right person approves or rejects in Slack, and the outcome is saved to the invoice log.',
      },
    ],
    result: 'Approvers see the issues already flagged, and QuickBooks only receives bills a person has approved.',
  },
  'solar-lead-scoring-follow-up': {
    situation: 'Website inquiries land in an inbox and wait there until someone has time to look.',
    approach: 'Every inquiry is answered at once, scored by fixed rules, and given to a rep with the details.',
    fixes: [
      {
        name: 'Slow first reply',
        problem: 'Good leads go cold before anyone calls them.',
        fix: 'The visitor gets a reply in under a second, then a personal email about what they asked for.',
      },
      {
        name: 'Uneven assignment',
        problem: 'Some reps are overloaded while others have nothing.',
        fix: 'Each qualified lead goes to the rep for that lead type who has gone longest without one.',
      },
      {
        name: 'Calling without context',
        problem: 'Reps call without knowing the building, the roof, or the electricity use.',
        fix: 'AI pulls those details from the message, fixed rules score the lead, and the rep gets both in Slack.',
      },
      {
        name: 'Forgotten leads',
        problem: 'Nobody notices when a lead is never called back.',
        fix: 'A lead with no follow-up after 15 working minutes is handed to the sales manager.',
      },
    ],
    result: 'Every valid inquiry gets an instant reply, and a missed follow-up reaches the manager instead of being forgotten.',
  },
  'ai-customer-support-agent': {
    situation: 'A small store answers every customer message by hand, from one inbox.',
    approach: 'An AI agent on WhatsApp answers from store records and passes refunds and hard cases to your team.',
    fixes: [
      {
        name: 'The same questions all day',
        problem: 'Where is my order? Can I return this? Does this boot run small?',
        fix: 'The agent answers from the store policies, order records, and stock list.',
      },
      {
        name: 'No reply after hours',
        problem: 'Messages sent at night or on the weekend wait until someone is back.',
        fix: 'Customers get an answer on WhatsApp at any hour.',
      },
      {
        name: 'Loose refund promises',
        problem: 'Whoever answers decides, and nobody records what was promised.',
        fix: 'Refunds go to Slack for a person to approve or reject, and the customer is emailed the decision.',
      },
      {
        name: 'Difficult conversations',
        problem: 'Upset customers and unusual questions sit in the same queue as everything else.',
        fix: 'They are handed to the team, who reply from a Slack thread while the customer stays on WhatsApp.',
      },
    ],
    result: 'Routine questions are answered right away, and your team handles the refunds and difficult cases.',
  },
  'ai-appointment-setter': {
    situation: 'Appointments come in by phone, and nobody is always free to pick up.',
    approach: 'An AI voice agent answers the phone and books, moves, or cancels while the caller is on the line.',
    fixes: [
      {
        name: 'Missed calls',
        problem: 'Calls after hours or at busy times go unanswered, and most callers leave no message.',
        fix: 'An AI voice agent answers at any hour and books while the caller is on the line.',
      },
      {
        name: 'Slow booking',
        problem: 'Staff read out free times and type each booking into the calendar.',
        fix: 'It reads the calendar, offers open times, and checks the slot is still free before booking it.',
      },
      {
        name: 'Changes and cancellations',
        problem: 'Someone has to find the booking, edit the calendar, and update the records.',
        fix: 'It finds the appointment, moves or cancels it, and updates Google Calendar and Airtable together.',
      },
      {
        name: 'No record of calls',
        problem: 'Nobody can say for sure who called or what was agreed.',
        fix: 'The result of every call is saved to Airtable when it ends.',
      },
    ],
    result: 'Callers can book, move, or cancel at any hour, and the calendar matches the records.',
  },
  'ai-unpaid-invoice-reminders': {
    situation: 'Someone chases unpaid invoices when they find the time, so it happens too often or not at all.',
    approach: 'Fixed rules decide who gets a reminder each morning, AI writes it, and every reply is read and sorted.',
    fixes: [
      {
        name: 'Inconsistent chasing',
        problem: 'Some customers get reminders every day, and others get none.',
        fix: 'Each morning, fixed rules decide who gets a reminder and how firm it should be. AI only writes the email.',
      },
      {
        name: 'Chasing the wrong people',
        problem: 'Customers who disputed a bill or promised a date still get reminders.',
        fix: 'A dispute stops all reminders until a person clears it. A promised date pauses them.',
      },
      {
        name: 'Unread replies',
        problem: 'Replies sit in the inbox while the next reminder goes out.',
        fix: 'AI sorts each reply, and the workflow sets the next step or passes it to a person.',
      },
      {
        name: 'Surprise final notices',
        problem: 'A harsh final notice reaches a key client before their account manager knows.',
        fix: 'At 30 days late, the account owner is told in Slack before the final notice goes out.',
      },
    ],
    result: 'Overdue invoices are followed up by the same rules, and people step in only for disputes, questions, and key clients.',
  },
  'ai-prospecting-apollo': {
    situation: 'Finding new prospects means hours of searching, copying contacts, and writing first emails from scratch.',
    approach: 'One form finds matching people, scores them, and drafts a researched email for your team to approve.',
    fixes: [
      {
        name: 'Manual searching',
        problem: 'Finding the right decision-makers takes hours.',
        fix: 'The team fills in one form, and Apollo returns people who match.',
      },
      {
        name: 'Wasted credits',
        problem: 'Contact data is bought for people who are a poor fit or were already contacted.',
        fix: 'Known prospects are skipped, and only the best matches use Apollo credits.',
      },
      {
        name: 'Generic emails',
        problem: 'Nobody has time to research every company and write a personal email.',
        fix: 'AI reads each company website and drafts a short email using only what it finds there.',
      },
      {
        name: 'Messy handoff',
        problem: 'Good prospects reach the CRM late, without the research behind them.',
        fix: 'Approve someone in the sheet, and they become a Pipedrive deal with the research attached.',
      },
    ],
    result: 'Your team reviews a scored list with emails already drafted, and nothing is sent without a person.',
  },
  'hotel-employee-onboarding': {
    situation: 'Every new hire means the same setup by hand, then weeks of chasing documents and access.',
    approach: 'One form sets up the new hire for their role, then a daily check follows up on what is missing.',
    fixes: [
      {
        name: 'Repeated setup',
        problem: 'Folders, records, orientation, and welcome emails are done again for each person.',
        fix: 'HR fills in one form, and the workflow sets up all of it for that role.',
      },
      {
        name: 'Chasing documents',
        problem: 'HR sends reminders one at a time, with no clear view of what is missing.',
        fix: 'Each document is tracked in Airtable, and reminders stop once it is uploaded.',
      },
      {
        name: 'Forgotten access',
        problem: 'Key cards and system logins are late because nobody follows up.',
        fix: 'IT gets the request on setup, then reminders from the daily check until it is done.',
      },
      {
        name: 'Repeat policy questions',
        problem: 'The same questions reach HR again and again, and answers can differ.',
        fix: 'HR can ask a chat assistant that answers only from company policy.',
      },
    ],
    result: 'New hires are set up the same way from one form and followed up until day 30.',
  },
  'hr-evaluation-assistant': {
    situation: 'Every application means opening a CV, comparing it with the job post, and deciding by hand.',
    approach: 'AI reads each CV against the job, asks questions for that role, and books the interview.',
    fixes: [
      {
        name: 'Slow replies',
        problem: 'Strong applicants wait days to hear back, and some take other offers.',
        fix: 'AI reads each CV against the job as soon as it arrives, then shortlists or declines.',
      },
      {
        name: 'Generic follow-up',
        problem: 'Shortlisted applicants get the same email whatever the role.',
        fix: 'They answer questions written for that role, then get a personal invite.',
      },
      {
        name: 'Scheduling back and forth',
        problem: 'Agreeing on an interview time takes several emails.',
        fix: 'It finds a time in the interviewer’s calendar, confirms it is free, and books it.',
      },
      {
        name: 'Unprepared interviews',
        problem: 'Interviewers walk in without questions for the person in front of them.',
        fix: 'AI prepares questions from the CV and answers, and saves them to the applicant’s record.',
      },
    ],
    result: 'Applicants go from form to booked interview on their own, and every decision is saved for your team to review.',
  },
  'gmail-attachment-filing': {
    situation: 'Clients email receipts, statements, and scans every day, and someone files each one by hand.',
    approach: 'Label an email once, and AI names each attachment, files it in Google Drive, and logs it.',
    fixes: [
      {
        name: 'Filing by hand',
        problem: 'Every attachment is downloaded and saved one at a time.',
        fix: 'Label the email once, and its attachments are saved to Google Drive on the next 15-minute check.',
      },
      {
        name: 'Names that say nothing',
        problem: 'You have to open scan001.pdf to find out what it is.',
        fix: 'AI reads each file and gives it a short name that says what it is.',
      },
      {
        name: 'No record',
        problem: 'Nobody can say what arrived, when, or where it was saved.',
        fix: 'Each file gets a row in Google Sheets with its date, old name, new name, and link.',
      },
      {
        name: 'Clients left wondering',
        problem: 'Senders never know if their documents were received.',
        fix: 'The sender gets one receipt listing every file that was saved.',
      },
    ],
    result: 'Documents are easy to find, and both you and the client can see they arrived.',
  },
  'order-stock-check': {
    situation: 'Orders are confirmed before anyone checks whether the item is in stock.',
    approach: 'Every new order is checked against stock, then confirmed or put on hold, and the customer is told.',
    fixes: [
      {
        name: 'Promises before checks',
        problem: 'Customers are promised products that are not there.',
        fix: 'Every new order is compared with the stock count, and only full orders are confirmed.',
      },
      {
        name: 'Surprise sell-outs',
        problem: 'Nobody notices an item running low until it is gone.',
        fix: 'When an order takes stock below its reorder level, operations gets a Slack alert.',
      },
      {
        name: 'Customers left guessing',
        problem: 'When an order cannot be filled, the customer hears nothing.',
        fix: 'The order goes on hold, the customer is told about the delay, and a person is asked to follow up.',
      },
      {
        name: 'No order history',
        problem: 'There is no note of what happened to each order, or when.',
        fix: 'Each order is marked with its outcome and the time it was handled.',
      },
    ],
    result: 'No order is confirmed without the stock to fill it, and the customer hears back either way.',
  },
  'airtable-crm-lead-engagement': {
    situation: 'Clients sit on a pipeline board, but someone still has to remember the next step at every stage.',
    approach: 'Each time a card moves to a new stage, the right folder, follow-up, or email goes out for that client.',
    fixes: [
      {
        name: 'Late project folders',
        problem: 'New projects start without a shared place for files.',
        fix: 'Move the card to Ready to Start, and the Drive folder and first task are created.',
      },
      {
        name: 'Forgotten follow-ups',
        problem: 'Quiet leads and unanswered quotes go cold.',
        fix: 'A follow-up goes out right away, then one nudge two days later if nothing has changed.',
      },
      {
        name: 'Uneven client emails',
        problem: 'Welcome and thank-you notes depend on who has time that day.',
        fix: 'AI writes and sends a welcome when a client approves, and a thank-you when they have paid.',
      },
      {
        name: 'The same email twice',
        problem: 'Moving a card back and forth could send a client the same message again.',
        fix: 'Each stage is recorded before anything is sent, so it runs only once per client.',
      },
    ],
    result: 'Move the card, and the next step happens once, with every email logged on the client’s record.',
  },
};
