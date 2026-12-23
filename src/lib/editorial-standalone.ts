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
  }

];
