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
  }
];
