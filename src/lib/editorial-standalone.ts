import type { EditorialPost } from "./editorial-blog";

// Already-published editorial content; scheduled articles stay server-only.
export const standaloneEditorialPosts: EditorialPost[] = [
  {
    "slug": "website-launch-checklist-rollback-plan",
    "title": "Website Launch Checklist: What to Test and When to Roll Back",
    "seoTitle": "Website Launch Checklist and Rollback Plan",
    "description": "Prove enquiries, bookings and redirects work before launch. Use this checklist to record test results, name a decision-maker and plan a safe rollback.",
    "category": "Web development",
    "keyword": "website launch checklist",
    "relatedKeywords": [
      "website rollback plan",
      "small business website launch",
      "website go-live checklist",
      "website relaunch redirects"
    ],
    "publishAt": "2026-12-18T19:05:00.000Z",
    "cover": "/editorial/website-launch-checklist-rollback-plan.webp",
    "alt": "Three website launch stages connected in order: preview, live check and restore.",
    "summary": "Before launching a small-business website, prove that one customer can complete your most important action and that the right person receives it. Record the last working version, name who can restore it, and agree in advance which failures would trigger a rollback.",
    "intro": "A homepage can look perfect while the quote form sends enquiries to an old inbox. That is why a launch checklist should test what happens after the click, not just how the site looks. For a small team, one shared page is enough: log each critical test, the expected result, what actually happened and who can make the go/no-go call.",
    "sections": [
      {
        "heading": "1. Prove the customer journey on preview",
        "paragraphs": [
          "Pick the action the site exists to support: requesting a quote, booking a slot or paying a deposit. Start from the page a new visitor is likely to land on, not from an admin shortcut. On a phone, complete the action with synthetic data and check that the expected confirmation appears. Then verify the destination: the office inbox, booking calendar or order dashboard. A success message alone proves very little.",
          "Test one failure as well. A missing field should show a clear correction; a full appointment slot should offer the next step rather than confirm a booking. For payments, use a provider’s sandbox: Stripe’s testing guide shows how to simulate accepted and declined payments without moving money."
        ],
        "points": [
          "A useful evidence entry: “Mobile quote request → confirmation displayed → test enquiry appeared in the office inbox → duty manager verified it.”"
        ]
      },
      {
        "heading": "2. Do not strand customers on old links",
        "paragraphs": [
          "For a relaunch, make an old-to-new URL list. Start with pages linked from Google, social profiles, email campaigns and customer bookmarks. Google Search Central recommends mapping old URLs to their matching destinations and checking redirects rather than sending unrelated pages to the homepage.",
          "After switching, open a few old links directly. Confirm that they end at the intended page and that the page loads. Check that your live sitemap lists the new URLs and that staging-only indexing restrictions have not carried into production."
        ],
        "points": []
      },
      {
        "heading": "3. Decide who calls a rollback",
        "paragraphs": [
          "Write down the last working release, who can restore it, and what counts as a launch-stopping failure. For example, a missing footer icon can usually wait; an enquiry or payment path that consistently fails cannot. Vercel can return production traffic to an eligible previous deployment, but a hosting rollback does not reverse database writes or third-party actions. If the release changes stored data, agree how to restore or reconcile it before launch."
        ],
        "points": []
      },
      {
        "heading": "4. Repeat the critical check on the live domain",
        "paragraphs": [
          "As soon as the site goes live, use the public address on a phone and run your critical test again with a clearly labelled test record and a controlled destination. Production can have different settings from preview. Write down the time, result and next check. If you roll back, repeat the same test against the restored version; a green deployment badge is not proof that the customer journey works."
        ],
        "points": []
      }
    ],
    "faqs": [
      {
        "question": "Is a successful deployment enough to launch a website?",
        "answer": "No. A successful build does not establish that your enquiry inbox, booking calendar or integrations work on the public domain."
      },
      {
        "question": "When should a small business roll back a website release?",
        "answer": "Use the criteria you agreed before launch, such as failed enquiries, bookings or checkout. Restore only when the previous release can safely handle current data."
      },
      {
        "question": "Does a website rollback undo bookings or payments?",
        "answer": "Not by itself. It normally changes the site version serving visitors. Review and reconcile bookings, payments and other records separately."
      }
    ],
    "links": [
      {
        "label": "Google Search Central: Site moves and migrations",
        "href": "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes"
      },
      {
        "label": "Stripe: Simulate payments in a sandbox",
        "href": "https://docs.stripe.com/testing"
      },
      {
        "label": "Vercel: Instant rollback on a deployment",
        "href": "https://vercel.com/docs/instant-rollback"
      },
      {
        "label": "Apexa AI Labs: Web development",
        "href": "https://www.apexaailabs.com/services/web"
      }
    ]
  },

  {
    "slug": "ai-agent-vendor-demo-scorecard",
    "title": "What to Ask an AI Agent Vendor to Show in a Demo",
    "seoTitle": "AI Agent Vendor Demo: A Buyer’s Scorecard",
    "description": "Give each AI agent vendor the same three scenarios. Compare failure handling, staff handover and evidence before paying for a larger build.",
    "category": "AI agents",
    "keyword": "AI agent vendor demo",
    "relatedKeywords": [
      "AI agent pilot scorecard",
      "procure AI agents",
      "AI vendor evaluation checklist"
    ],
    "alt": "Three case cards and an evidence checklist for an AI agent demonstration.",
    "summary": "Ask every vendor to run the same normal request, one with missing information and one that needs staff approval. Score the outcome and the evidence separately. Choose a narrow pilot only after you know how the agent stops and who takes over.",
    "intro": "A polished sales demo proves that a workflow can look smooth on one example. Your team needs to know what happens when the answer is unclear or the agent cannot finish. Give candidates a repeatable test rather than asking for a tour of their features.",
    "sections": [
      {
        "heading": "Send a one-page test brief",
        "paragraphs": [
          "Describe one job, who owns it today and what counts as success. A training team could ask an agent to draft a response about joining a course, cite the policy and put requests for exceptions into a staff queue. Use fictional names and files. Tell vendors in advance not to use your real mailbox or customer system during the comparison."
        ],
        "points": []
      },
      {
        "heading": "Run the same three scenarios",
        "paragraphs": [
          "First, check a straightforward request against a known answer. Next, remove the rule the agent would need and see how clearly it asks for help. Finally, change one business condition and require a handover instead of allowing the agent to approve an exception. Ask the vendor to show what the customer saw, what staff received and which tool calls actually ran."
        ],
        "points": []
      },
      {
        "heading": "Score proof, not presentation",
        "paragraphs": [
          "For each scenario, mark the outcome as passed, partial or failed. Record separately whether the result came from a live test, a recording or a verbal assurance. A missing approval or unsupported action should fail the case even if the answer is otherwise useful. Let staff review examples they expect to see in real work. General recommendations for task-specific tests and human scoring appear in OpenAI’s evaluation guidance."
        ],
        "points": []
      },
      {
        "heading": "Keep the pilot small enough to stop",
        "paragraphs": [
          "Agree how long the pilot runs, who reviews failed cases and which credentials the vendor needs. Start with draft-only access where practical. Require examples and a handover note rather than a promise of an accuracy percentage. A pilot has done useful work if it shows the workflow should stay manual."
        ],
        "points": []
      }
    ],
    "faqs": [
      {
        "question": "Should we ask for a live demo?",
        "answer": "Yes, when possible. Make the scenario and constraints the same for each vendor."
      },
      {
        "question": "Should we provide real customers’ details?",
        "answer": "No. Use fictional or appropriately sanitised records for the initial comparison."
      },
      {
        "question": "What if two vendors pass?",
        "answer": "Compare the ongoing monitoring, operating cost assumptions and who owns fixes."
      }
    ],
    "links": [
      {
        "label": "OpenAI: Task-specific evaluation best practices",
        "href": "https://developers.openai.com/api/docs/guides/evaluation-best-practices"
      },
      {
        "label": "NIST: Generative AI risk-management profile",
        "href": "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence"
      },
      {
        "label": "Apexa: Automation services",
        "href": "https://www.apexaailabs.com/services/automations"
      }
    ],
    "publishAt": "2026-12-23T05:24:00.000Z",
    "cover": "/editorial/ai-agent-vendor-demo-scorecard.webp"
  },
  {
    "slug": "payment-webhook-reconciliation",
    "title": "Payment Webhooks: How to Prove One Payment Creates One Order",
    "seoTitle": "Payment Webhook Reconciliation for Small Businesses",
    "description": "Test duplicate notices, delayed events and paid-but-missing orders. Give staff a practical way to reconcile payments without charging twice.",
    "category": "Integrations",
    "keyword": "payment webhook reconciliation",
    "relatedKeywords": [
      "duplicate payment webhook test",
      "paid but order missing",
      "payment integration acceptance checklist"
    ],
    "alt": "A payment event matched to one order with an exception lane for staff review.",
    "summary": "Keep the payment provider’s reference with the order and design repeat notifications so they cannot recreate it. Track mismatches in a staff queue, and reconcile against the provider before charging or asking the customer to try again.",
    "intro": "A shopper has a receipt but your order screen says Pending. That is an integration problem, not a reason to take payment again. Start by deciding which records are authoritative and what people should see when those records disagree.",
    "sections": [
      {
        "heading": "Decide who owns each status",
        "paragraphs": [
          "Use the payment provider for the payment outcome and your own order system for what has been fulfilled or dispatched. Link them using stable identifiers. The customer-facing message should say what is verified. Paid and fulfilment pending is a useful state; a vague Success banner is not a substitute for the order record."
        ],
        "points": []
      },
      {
        "heading": "Expect the same notice more than once",
        "paragraphs": [
          "A webhook is a notification sent from one service to another. Stripe’s docs explain that events can be retried, duplicated and received out of order. Your implementation should record processed event IDs and make the underlying order update safe to repeat. In addition to event identity, make sure the affected order or action cannot be created twice for the same business payment."
        ],
        "points": []
      },
      {
        "heading": "Give staff a way to compare the two systems",
        "paragraphs": [
          "Keep a reconciliation view with provider reference, order reference, actual payment state and whether the order exists. Flag paid-but-missing, unexpected amount and mismatched payment currency rather than guessing a resolution. Give the operator a clear next action: inspect, repair through an approved process, or escalate. Do not retry a charge to make the list look tidy."
        ],
        "points": []
      },
      {
        "heading": "Test exceptions in a provider sandbox",
        "paragraphs": [
          "Check the normal flow first: observe the payment, order, receipt and staff record. Then repeat a status notification, delay part of the flow and simulate a payment that exists without an order. Check that one payment still yields one order, while a mismatch gets a usable reference. Save the test outcome separately from any claim about production performance."
        ],
        "points": []
      }
    ],
    "faqs": [
      {
        "question": "Does a payment webhook mean the customer’s order is fulfilled?",
        "answer": "No. Use the provider’s payment record and your fulfilment record as separate sources of truth."
      },
      {
        "question": "Should we retry charging after a timeout?",
        "answer": "Check the original attempt first. If you cannot verify it, send it to staff rather than creating a new charge."
      },
      {
        "question": "Can we validate this without real payment data?",
        "answer": "Yes. Start with your provider’s sandbox and fictional orders."
      }
    ],
    "links": [
      {
        "label": "Stripe: Webhook event delivery and duplicates",
        "href": "https://docs.stripe.com/webhooks"
      },
      {
        "label": "Stripe: Sandbox testing",
        "href": "https://docs.stripe.com/testing"
      },
      {
        "label": "Apexa: Booking confirmation workflow",
        "href": "https://www.apexaailabs.com/blog/booking-confirmation-workflow"
      }
    ],
    "publishAt": "2026-12-23T05:24:00.000Z",
    "cover": "/editorial/payment-webhook-reconciliation.webp"
  },
  {
    "slug": "spreadsheet-to-crm-migration-rehearsal",
    "title": "Move a Spreadsheet into a CRM Without Losing the Records Staff Need",
    "seoTitle": "Spreadsheet-to-CRM Migration: A Rehearsal Checklist",
    "description": "Run a small CRM migration rehearsal. Match fields, account for rejected rows, check staff permissions and agree who can stop the cutover.",
    "category": "Custom software",
    "keyword": "spreadsheet to CRM migration checklist",
    "relatedKeywords": [
      "small business CRM migration",
      "CRM data import rehearsal",
      "spreadsheet data migration cutover"
    ],
    "alt": "Spreadsheet records passing through field mapping and a CRM preview with exceptions separated.",
    "summary": "Rehearse an import on a small representative sample. Map each field, agree on duplicate rules, and account for imported, rejected and intentionally skipped rows. Let staff complete real tasks on test records before moving the live spreadsheet.",
    "intro": "The important test is not whether a CRM says Import complete. It is whether someone can find an active customer, read the right notes and pick up the next action without opening the old spreadsheet.",
    "sections": [
      {
        "heading": "Map fields with the people who use them",
        "paragraphs": [
          "List the columns staff need for daily work. Pair each one with a destination field, format and owner. Mark notes that should not migrate. Write down how you will handle blank dates, two names with one address and rows linked to the same organisation. Take examples from different teams instead of choosing only tidy rows."
        ],
        "points": []
      },
      {
        "heading": "Account for every row before approving the cutover",
        "paragraphs": [
          "Use a read-only source snapshot and import a representative sample into a test workspace. Keep counts for accepted, rejected, intentionally excluded and merged rows. Check that the categories add up to the input under your agreed counting rules. Review a few records manually. A matching total does not prove that the right notes or owners were attached."
        ],
        "points": []
      },
      {
        "heading": "Let staff demonstrate the new workflow",
        "paragraphs": [
          "Ask one user to find an existing account, update an approved test record and search by a field customers actually give them. Ask a different staff role to verify access boundaries. Check CSV exports too, including dates and identifiers. If a new tool exports a display name but loses the record ID, future integrations will be harder to reconcile."
        ],
        "points": []
      },
      {
        "heading": "Name a cutover decision-maker",
        "paragraphs": [
          "Agree when the spreadsheet stops accepting edits, where urgent changes are recorded during the move and who can stop the release. Keep the prior snapshot and define how you will reconcile any edits made after the cutover. GOV.UK’s legacy technology guidance is a useful planning reference for mapping dependencies before replacement, even outside government."
        ],
        "points": []
      }
    ],
    "faqs": [
      {
        "question": "Should we import every column?",
        "answer": "No. Keep what the new workflow needs, subject to business and applicable retention requirements."
      },
      {
        "question": "Can a successful import still be wrong?",
        "answer": "Yes. Counts may match while notes, owners, dates or permissions are incorrect."
      },
      {
        "question": "What is the first deliverable?",
        "answer": "A reviewed field map and a repeatable test import with a list of exceptions."
      }
    ],
    "links": [
      {
        "label": "GOV.UK: Managing legacy technology",
        "href": "https://www.gov.uk/guidance/managing-legacy-technology"
      },
      {
        "label": "GOV.UK: Technology decisions and open standards",
        "href": "https://www.gov.uk/guidance/make-use-of-open-standards"
      },
      {
        "label": "Apexa: Custom software services",
        "href": "https://www.apexaailabs.com/services/software"
      }
    ],
    "publishAt": "2026-12-23T05:24:00.000Z",
    "cover": "/editorial/spreadsheet-to-crm-migration-rehearsal.webp"
  },
  {
    "slug": "voice-agent-human-handoff-acceptance-test",
    "title": "Before Launching a Voice Agent, Test the Human Handoff",
    "seoTitle": "Voice AI Human Handoff: An Acceptance Test",
    "description": "Verify that a voice assistant can connect a caller to staff or take a useful callback request without claiming a transfer succeeded.",
    "category": "Voice AI",
    "keyword": "voice AI human handoff test",
    "relatedKeywords": [
      "voice agent transfer checklist",
      "AI receptionist callback acceptance test",
      "call transfer fallback"
    ],
    "alt": "A call branching to an answered human transfer or an unresolved callback request.",
    "summary": "Test both connected and unanswered transfers. A handoff passes only when the caller reaches the intended recipient or receives an honest alternative. Confirm that staff can see enough context to help without asking the caller to start again.",
    "intro": "Your phone demo says ‘I’ll transfer you now.’ Before launch, check which person picks up, what the operator sees, and whether the caller gets any help if nobody answers. Treat the spoken message as one step, not proof of a connection.",
    "sections": [
      {
        "heading": "Write down when the assistant should step aside",
        "paragraphs": [
          "Pick two or three calls that staff should handle, such as unclear availability or a customer asking for an exception. Record staffed hours, the destination and the fallback outside those hours. Two fictional roles are enough for a first pass: caller and duty operator. Do not involve real customers until you know how the tests behave."
        ],
        "points": []
      },
      {
        "heading": "Separate request, ringing and connection",
        "paragraphs": [
          "Keep distinct events for transfer requested, recipient rang, recipient connected and no answer. Transfer wording should follow the evidence you have. A useful design tells the caller when it is attempting to connect and, if that fails, explains the next action. Twilio’s Dial documentation describes call statuses including completed, busy and no answer; your app still needs to interpret the event sequence."
        ],
        "points": []
      },
      {
        "heading": "Prove the fallback and check its content",
        "paragraphs": [
          "If nobody answers, an assistant might offer a callback instead of leaving the customer listening to silence. Confirm a record is actually stored before saying a callback request was received. Limit the note to a contact channel and reason the operator needs. Test that the duty staff can find the record and take ownership. If the note is not stored, offer a known contact alternative rather than saying the team has it."
        ],
        "points": []
      },
      {
        "heading": "Run the same tests after routing changes",
        "paragraphs": [
          "Test an answered transfer, an unanswered transfer, an out-of-hours call and a caller who ends the call during handoff. Compare what the caller heard with call events and the staff queue. Run the test again when the number, staffed hours or recipient changes. Ask the operator which failures they can recognise without developer help."
        ],
        "points": []
      }
    ],
    "faqs": [
      {
        "question": "Does transfer requested mean a human answered?",
        "answer": "No. Use the provider’s call events and the actual test call to verify connection."
      },
      {
        "question": "What should happen out of hours?",
        "answer": "Offer a staffed alternative or an honest callback workflow your business can monitor."
      },
      {
        "question": "Can we start without routing real callers through it?",
        "answer": "Yes. Start on a test number with staff volunteers and fictional requests."
      }
    ],
    "links": [
      {
        "label": "Twilio: Dial status and action callbacks",
        "href": "https://www.twilio.com/docs/voice/twiml/dial"
      },
      {
        "label": "Apexa: Voice agent services",
        "href": "https://www.apexaailabs.com/services/voice"
      },
      {
        "label": "Apexa: After-hours enquiry workflow",
        "href": "https://www.apexaailabs.com/blog/after-hours-enquiry-workflow"
      }
    ],
    "publishAt": "2026-12-23T05:24:00.000Z",
    "cover": "/editorial/voice-agent-human-handoff-acceptance-test.webp"
  },
  {
    "slug": "automation-handover-runbook",
    "title": "What to Include in an Automation Handover Runbook",
    "seoTitle": "Automation Handover Runbook for Small Teams",
    "description": "Hand over an automation with a named owner, account map, failure checklist and one recovery drill the team can repeat without the builder.",
    "category": "Automation",
    "keyword": "automation handover runbook",
    "relatedKeywords": [
      "workflow automation ownership checklist",
      "automation recovery handover",
      "automation documentation for SMEs"
    ],
    "alt": "A workflow handover folder with owner, stop, resume and recovery markers.",
    "summary": "Write an automation handover as a playbook for a bad day. Name the owner, list the systems involved, explain how to recognise and pause failures, and prove one recovery step with a staff member before sign-off.",
    "intro": "A staff member notices a row did not arrive in the CRM. The original builder is unavailable. The runbook should tell them whether they can retry safely, whether the change already happened and whom to call if it did not.",
    "sections": [
      {
        "heading": "Give the document a clear owner and boundary",
        "paragraphs": [
          "Name the workflow, its trigger and what should happen at the end. List the apps, accounts and permissions it relies on without putting credentials in the document. Record the person who can approve production changes and a backup who can operate the workflow. Link to the configuration and the agreed access process instead of copying secrets."
        ],
        "points": []
      },
      {
        "heading": "Write recovery steps in the order staff need them",
        "paragraphs": [
          "Start with how to find a run and tell whether it finished. Then explain how to pause new work, inspect incomplete records and escalate. State when staff can replay a job and when they must check the receiving tool first. A successful outgoing request is not evidence that the intended record exists. Where a workflow writes to another system, show the reference the operator should compare."
        ],
        "points": []
      },
      {
        "heading": "Run one rehearsal at handover",
        "paragraphs": [
          "Use a test record and an agreed test environment. Simulate a missing destination, then ask the person receiving the handover to explain what failed and what they would do next. Avoid real external emails or changes during a drill. Record what was observed and revise the runbook wherever the owner needed to guess."
        ],
        "points": []
      },
      {
        "heading": "Keep the instructions current",
        "paragraphs": [
          "Update the runbook when a queue, email address, flow owner or integration changes. In AWS Well-Architected guidance, a runbook is an ordered set of steps for a known outcome; treat it as a repeatable operational task, not a list of tools. Keep one primary copy and attach a date or revision so the shift lead knows which procedure to follow."
        ],
        "points": []
      }
    ],
    "faqs": [
      {
        "question": "Is a workflow diagram enough?",
        "answer": "No. It supports the runbook, but staff also need failure signals, recovery steps and contacts."
      },
      {
        "question": "Should staff accounts and passwords be in the handover?",
        "answer": "List the account owner and secure access route; do not paste credentials."
      },
      {
        "question": "When is handover complete?",
        "answer": "When a named operator can follow the instructions, handle the agreed rehearsal case and knows what to escalate."
      }
    ],
    "links": [
      {
        "label": "AWS Well-Architected: Use runbooks for standard activities",
        "href": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ready_to_support_use_runbooks.html"
      },
      {
        "label": "Apexa: Automation services",
        "href": "https://www.apexaailabs.com/services/automations"
      },
      {
        "label": "Apexa: Website launch and rollback checklist",
        "href": "https://www.apexaailabs.com/blog/website-launch-checklist-rollback-plan"
      }
    ],
    "publishAt": "2026-12-23T05:24:00.000Z",
    "cover": "/editorial/automation-handover-runbook.webp"
  },
  {
    "slug": "custom-software-access-control-checklist",
    "title": "Custom Software Access Control: What to Check Before Accepting a Staff Portal",
    "seoTitle": "Staff Portal Access Control Checklist",
    "description": "Use a role and resource matrix to test what staff can view, edit, approve and export before your custom portal goes live.",
    "category": "Custom software",
    "keyword": "staff portal access control",
    "relatedKeywords": [
      "role based access control",
      "custom software acceptance test",
      "multi-tenant portal permissions"
    ],
    "publishAt": "2026-12-24T05:10:00.000Z",
    "cover": "/editorial/website-launch-checklist-rollback-plan.webp",
    "alt": "Three website launch stages connected in order: preview, live check and restore.",
    "summary": "Before accepting a staff portal, check who can do what to which record. A separate test account in each role should demonstrate both permitted and forbidden operations, including access to another branch’s records.",
    "intro": "A login screen proves identity, not authority. A receptionist may legitimately see appointments while having no right to export patient billing records. A branch supervisor may approve activity for their own location but not the entire company. Write these distinctions down before reviewing a demonstration.",
    "sections": [
      {
        "heading": "Build a small permission matrix",
        "paragraphs": [
          "For every role, name the resource and the action. Start with viewing, creating, editing, approving and exporting. Then specify which records qualify: owned records, a branch’s records or organisation-wide records. Use the business rules to decide; do not assume that all staff need all data.",
          "A useful first matrix has four rows: receptionist, branch supervisor, finance operator and administrator. One fictional appointment has a branch owner and a billing field. Specify not only who can see the appointment but who can see or change the billing field."
        ],
        "points": []
      },
      {
        "heading": "Test beyond the visible menu",
        "paragraphs": [
          "Use two appropriately authorised test accounts in separate branches. Verify a permitted edit in branch A and a prohibited attempt to access branch B through the authorised test environment. Then verify restricted exports and approval actions. Hiding an admin page does not prove protection when the underlying request remains reachable. OWASP recommends enforcing permissions by default and checking every request."
        ],
        "points": []
      },
      {
        "heading": "Test changes to a staff role",
        "paragraphs": [
          "A staff member may move teams or leave. Agree what happens to existing sessions and work assigned to them. In a controlled test, remove the branch assignment and verify that the previously accessible record no longer loads according to your revocation requirement. Check that the staff member can still perform any remaining permitted duties."
        ],
        "points": []
      },
      {
        "heading": "Request evidence before acceptance",
        "paragraphs": [
          "Ask for a matrix with each test result, test account and environment. Flag any policy exception approved by the business owner; avoid sharing customer data in screenshots or logs. Keep a named owner for approving future changes to roles. A small portal with a verified permission model is easier to extend than one whose restrictions exist only in its navigation."
        ],
        "points": []
      }
    ],
    "faqs": [
      {
        "question": "Are individual staff logins sufficient?",
        "answer": "No. Authentication identifies staff; authorisation decides which resources and operations they are allowed to access."
      },
      {
        "question": "Do permissions need testing after launch?",
        "answer": "Yes, especially when adding new roles, branches, exports or APIs."
      }
    ],
    "links": [
      {
        "label": "OWASP: Authorization Cheat Sheet",
        "href": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      },
      {
        "label": "Apexa: Custom software services",
        "href": "https://www.apexaailabs.com/services/software"
      }
    ]
  },
  {
    "slug": "business-database-restore-acceptance-test",
    "title": "Database Backup Restore Test: What a Small Business Should Request",
    "seoTitle": "Database Restore Test for Small Business",
    "description": "Agree downtime and data-loss targets, restore test records into isolation and verify that your application can use them.",
    "category": "Custom software",
    "keyword": "database backup restore test",
    "relatedKeywords": [
      "business software disaster recovery",
      "database recovery checklist",
      "restore acceptance criteria"
    ],
    "publishAt": "2026-12-24T05:10:00.000Z",
    "cover": "/editorial/website-launch-checklist-rollback-plan.webp",
    "alt": "Three website launch stages connected in order: preview, live check and restore.",
    "summary": "A backup is only useful if the team can restore it. Agree how much data may be lost and how long the workflow may be unavailable, then rehearse recovery using a separate environment and verify application-level records.",
    "intro": "A nightly backup notification tells a manager that a job reported completion. It does not prove that the files are usable or that staff could obtain an order, invoice or appointment after a disruption. A restore exercise answers that question without deliberately taking the live system offline.",
    "sections": [
      {
        "heading": "Define two business targets",
        "paragraphs": [
          "Ask the owner how many hours of new records they could reasonably reconstruct and how long they can operate manually. These become your recovery point objective (RPO) and recovery time objective (RTO). AWS distinguishes the two because a recent backup does not automatically mean a fast restoration.",
          "Illustrative scenario: a service desk accepts four hours of lost changes but needs its staff portal working within two hours. An overnight-only backup may miss the first target even if it can be restored quickly."
        ],
        "points": []
      },
      {
        "heading": "Choose a controlled sample",
        "paragraphs": [
          "Record the backup timestamp and create identifiable test records in a safe rehearsal environment. Include a record present at backup time and a later record that a point-in-time restore should not contain. Restore the chosen backup to a separate database with restricted credentials and no production write access. Avoid using real customer details in an improvised test system."
        ],
        "points": []
      },
      {
        "heading": "Prove normal operations after restore",
        "paragraphs": [
          "Connect a separate application instance to the restored database. Check the expected records, related items, permissions and a harmless test transaction. Record how long recovery took, including obtaining credentials and opening the application. If files or integrations live outside the database, test their availability separately."
        ],
        "points": []
      },
      {
        "heading": "Decide what happens to missing changes",
        "paragraphs": [
          "Write a reconciliation plan before releasing the restored service. If an external payment or order system may have accepted transactions after the backup, compare those references against the restored records. Do not blindly ask staff to repeat actions. Log which checks passed, the actual recovery point and recovery duration; review any gap against the agreed targets."
        ],
        "points": []
      }
    ],
    "faqs": [
      {
        "question": "Is a cloud provider backup notification enough?",
        "answer": "No. It confirms the job’s reported status, not that application data can be restored and used."
      },
      {
        "question": "Should recovery be tested on the live database?",
        "answer": "Use an isolated rehearsal copy unless a separately planned and authorised failover exercise calls for production."
      }
    ],
    "links": [
      {
        "label": "AWS: Define recovery objectives",
        "href": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html"
      },
      {
        "label": "AWS: Disaster recovery testing",
        "href": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-database-disaster-recovery/testing.html"
      },
      {
        "label": "Apexa: Custom software development",
        "href": "https://www.apexaailabs.com/services/software"
      }
    ]
  },
  {
    "slug": "purchase-approval-workflow-record-version",
    "title": "Purchase Approval Workflow: Prevent Approving an Outdated Request",
    "seoTitle": "Purchase Approval Workflow: Revision Controls",
    "description": "Tie every purchase approval to the exact request revision and test edits, expired decisions and duplicate clicks before rollout.",
    "category": "Automation",
    "keyword": "purchase approval workflow",
    "relatedKeywords": [
      "purchase request change approval",
      "automated approval controls",
      "approval workflow design"
    ],
    "publishAt": "2026-12-24T05:10:00.000Z",
    "cover": "/editorial/automation-handover-runbook.webp",
    "alt": "A workflow handover folder with owner, stop, resume and recovery markers.",
    "summary": "Design purchase approvals around an immutable request revision: approve a particular amount, supplier and scope, not an editable form. Material edits should require a new decision, while expired or duplicate decisions must not release the purchase.",
    "intro": "An approval email with a green button is convenient. The risk is that the underlying purchase request can change afterwards. The manager’s decision for 10 units is not permission to order 100. Specify this before implementing an approval workflow or connecting it to procurement software.",
    "sections": [
      {
        "heading": "Define the revision boundary",
        "paragraphs": [
          "Identify the fields that a decision covers: supplier, quantity, amount, currency and purpose, for example. Store a snapshot or revision identifier with the approval task. Decide which edits require a fresh approval; a spelling correction might not matter, while an amount increase typically does.",
          "Illustrative case: request PR-17 revision 1 is for 10 items at 50 each. Before the reviewer opens the link, the quantity changes to 15. Revision 1 cannot approve revision 2. Showcase both values in the replacement approval so the reviewer understands the change."
        ],
        "points": []
      },
      {
        "heading": "Treat the decision as its own record",
        "paragraphs": [
          "Capture the reviewer, decision time, approved revision and any comments. Verify that the system checks current revision and reviewer authority when it receives a response, not just when it sends a notification. Microsoft Power Automate distinguishes creating an approval from waiting for and collecting its decision; your business system still owns the relationship between decision and request."
        ],
        "points": []
      },
      {
        "heading": "Set a timeout and escalation",
        "paragraphs": [
          "An expired approval is not automatically rejected or approved unless that policy is explicitly defined. Route a pending decision to the agreed delegate or back to the requester. Display the state in one shared queue rather than letting mailboxes become the only source of truth. If the purchasing system is unavailable, preserve the approved revision without claiming an order was placed."
        ],
        "points": []
      },
      {
        "heading": "Run four acceptance cases",
        "paragraphs": [
          "Test one unchanged request, one altered before response, one expired task and one duplicate response. Confirm the exact order payload in a safe sandbox and ensure only the currently approved revision progresses. A reviewer should also be able to explain why a blocked purchase did not proceed."
        ],
        "points": []
      }
    ],
    "faqs": [
      {
        "question": "Should a changed amount need a new approval?",
        "answer": "If the amount is part of the authorised revision, configure a fresh decision after material changes."
      },
      {
        "question": "Does approval mean the supplier has received an order?",
        "answer": "No. Record the downstream result separately from the approval decision."
      }
    ],
    "links": [
      {
        "label": "Microsoft: Approval actions and decisions",
        "href": "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/approvals/differences-between-flow-approval-actions"
      },
      {
        "label": "Apexa: Automation services",
        "href": "https://www.apexaailabs.com/services/automations"
      }
    ]
  },
  {
    "slug": "api-integration-rate-limit-acceptance-test",
    "title": "API Integration Rate Limits: How to Keep a Workflow from Getting Stuck",
    "seoTitle": "API Integration Rate Limits and Retry Testing",
    "description": "Test rate-limited, unavailable and rejected requests with a bounded recovery plan that avoids repeated calls and silent failures.",
    "category": "Integrations",
    "keyword": "API integration rate limits",
    "relatedKeywords": [
      "CRM API throttling",
      "integration recovery queue",
      "API retry acceptance test"
    ],
    "publishAt": "2026-12-24T05:10:00.000Z",
    "cover": "/editorial/automation-handover-runbook.webp",
    "alt": "A workflow handover folder with owner, stop, resume and recovery markers.",
    "summary": "A reliable integration does not keep trying indefinitely. It distinguishes temporary throttling from invalid requests, limits its retry attempts, and keeps a record of items that need attention. Test recovery using simulated provider responses before launch.",
    "intro": "A team importing approved records into a CRM may discover that its provider accepts only a certain request rate. The useful design question is not how quickly a script can send everything; it is how staff know which records were completed when the provider slows down or fails.",
    "sections": [
      {
        "heading": "Map responses to actions",
        "paragraphs": [
          "Document which errors are temporary and which require correction. Respect a provider’s documented retry interval or Retry-After header. Microsoft’s retry guidance recommends bounded delays for transient failures rather than repeatedly retrying permanent errors. A revoked permission or invalid field usually needs an operator to correct the problem.",
          "Use a safe provider sandbox or a test double. Make a batch of ten synthetic records, simulate throttling after three, and verify that the remaining seven retain a visible waiting state rather than disappearing."
        ],
        "points": []
      },
      {
        "heading": "Protect the shared service",
        "paragraphs": [
          "Agree a retry budget and queue size. Slow workers when the provider signals overload; consider backoff and jitter to avoid simultaneous retries. A prolonged failure may warrant temporarily pausing the connection and notifying a named operator. The customer or staff view should distinguish pending work from accepted work."
        ],
        "points": []
      },
      {
        "heading": "Handle ambiguous outcomes",
        "paragraphs": [
          "If the response is lost after sending a change, the action may already have succeeded. Where the provider supports it, reuse a stable operation identifier, look up existing results, or use the service’s documented idempotent operation. If no safe check exists, route ambiguity for review instead of repeatedly creating records."
        ],
        "points": []
      },
      {
        "heading": "Ask for a measurable demonstration",
        "paragraphs": [
          "Test a temporary limit that clears, a permanent validation error and an outage that exhausts the retry budget. Record attempted versus accepted records, remaining work and the time until recovery. The integration passes the business test when staff can account for each record and restart the remaining work without repeating previously confirmed actions."
        ],
        "points": []
      }
    ],
    "faqs": [
      {
        "question": "Should every failed API call be retried?",
        "answer": "No. Retry temporary failures within agreed limits and correct permanent failures separately."
      },
      {
        "question": "Can a retry increase integration load?",
        "answer": "Yes. Repeated immediate attempts may worsen an overloaded provider; follow response guidance and limit retries."
      }
    ],
    "links": [
      {
        "label": "Microsoft: Retry pattern",
        "href": "https://learn.microsoft.com/en-us/azure/architecture/patterns/retry"
      },
      {
        "label": "Microsoft: Avoid retry storms",
        "href": "https://learn.microsoft.com/en-us/azure/architecture/antipatterns/retry-storm/"
      },
      {
        "label": "Apexa: Data pipeline and integration services",
        "href": "https://www.apexaailabs.com/services/pipelines"
      }
    ]
  },
  {
    "slug": "business-dashboard-kpi-definition-checklist",
    "title": "Business Dashboard KPI Definitions: How to Stop Conflicting Reports",
    "seoTitle": "Business Dashboard KPI Definition Checklist",
    "description": "Define time windows, inclusion rules, exceptions and refresh timestamps before your team accepts a custom dashboard.",
    "category": "Custom software",
    "keyword": "business dashboard KPI definitions",
    "relatedKeywords": [
      "operations dashboard requirements",
      "management reporting data quality",
      "KPI data source checklist"
    ],
    "publishAt": "2026-12-24T05:10:00.000Z",
    "cover": "/editorial/spreadsheet-to-crm-migration-rehearsal.webp",
    "alt": "Spreadsheet records passing through field mapping and a CRM preview with exceptions separated.",
    "summary": "Agree each KPI’s meaning before choosing a dashboard design. Every figure needs a source, calculation, reporting period, inclusion rule, and owner. Then verify a small fictional dataset manually against the displayed totals.",
    "intro": "Operations and finance may both say “completed orders” but mean different things: operational fulfilment or payment received. A polished dashboard cannot settle that difference. Its calculations should make the agreed definition visible and reproducible.",
    "sections": [
      {
        "heading": "Write a definition card",
        "paragraphs": [
          "For a KPI, specify the record source, date field, reporting time zone, status included and exceptions excluded. Name the owner who can confirm changes. For a revenue figure, clarify whether it represents invoiced amounts, paid balances or net amounts after refunds. Do not combine measures merely because they use the same currency.",
          "Illustrative case: five orders opened in December; four completed in December, and one completed in January. One of the four was later cancelled. Decide whether “December completions” measures the historic event count or current non-cancelled orders. Both can be useful, but they should have different labels."
        ],
        "points": []
      },
      {
        "heading": "Check how records are joined",
        "paragraphs": [
          "An order may link to several lines or payment records. When combining them, avoid counting the same order multiple times. Microsoft’s Power BI modelling guidance distinguishes fact data from descriptive dimensions and emphasises correct model relationships. Make a tiny sample with a repeated order key and calculate the expected total on paper."
        ],
        "points": []
      },
      {
        "heading": "Show when the data was refreshed",
        "paragraphs": [
          "A zero can mean no activity, but a failed import can also leave yesterday’s figures on screen. Include the latest successful refresh, reporting timezone and missing-source indicator. If one source appears stale, allow staff to identify which numbers may be affected instead of hiding uncertainty behind a dashboard-wide green status."
        ],
        "points": []
      },
      {
        "heading": "Accept figures rather than colours",
        "paragraphs": [
          "Give a manager the definitions and five to ten fictional records including a duplicate, a cancelled entry and a boundary-time case. Manually calculate the expected totals and compare them to each selected dashboard filter. Record disagreements and revise the definition or calculation before accepting the design."
        ],
        "points": []
      }
    ],
    "faqs": [
      {
        "question": "Should departments share every KPI definition?",
        "answer": "They should agree shared definitions while separately labelling measures that answer different business questions."
      },
      {
        "question": "What is a useful dashboard acceptance check?",
        "answer": "A small dataset with known totals, edge cases, filters and a sample missing-source condition."
      }
    ],
    "links": [
      {
        "label": "Microsoft: Star schema and Power BI semantic models",
        "href": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
      },
      {
        "label": "Apexa: Custom software services",
        "href": "https://www.apexaailabs.com/services/software"
      }
    ]
  }
];
