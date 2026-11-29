<p align="center"><img src="./Animated%20Forethinq%20Wordmark.gif" alt="Forethinq Labs" width="100%"/></p>
<p align="center"><img src="https://readme-typing-svg.demolab.com?lines=Lead-flow%20automation;Email%20triage%20%26%20draft%20replies;WhatsApp%20AI%20assistants;AI%20data%20extraction;FAQ%20chatbots%20%26%20auto%20reports;Workflow%20fixes%20%26%20rescues&font=Fira%20Code&center=true&vCenter=true&width=650&height=45&color=7FD4FF&size=24&pause=1000" alt="Lead-flow automation · Email triage &amp; draft replies · WhatsApp AI assistants · AI data extraction · FAQ chatbots &amp; auto reports · Workflow fixes &amp; rescues"/></p>
<p align="center"><strong>n8n / Make automations + AI integrations for businesses that run on leads.</strong></p>
<p align="center">I build systems that catch every lead, qualify it, and follow up automatically —<br/>so nothing slips through while you're busy doing the actual work.</p>
<p align="center">🟢 <strong>Available for new projects</strong> — fixed price, small paid test welcome, working worldwide.</p>
<p align="center">🌐 <strong>Website:</strong> <a href="https://forethinq.github.io/Forethinq/">forethinq.github.io/Forethinq</a></p>

<p align="center"><strong>⚙️ Automation</strong>&nbsp;&nbsp;<img src="./assets/badges/n8n.svg" alt="n8n"/> <img src="./assets/badges/make.svg" alt="Make"/></p>
<p align="center"><strong>🤖 AI</strong>&nbsp;&nbsp;<img src="./assets/badges/gemini.svg" alt="Google Gemini"/> </p>
<p align="center"><strong>🐍 Code &amp; data</strong>&nbsp;&nbsp;<img src="./assets/badges/python.svg" alt="Python"/> <img src="./assets/badges/google-sheets.svg" alt="Google Sheets"/></p>

<p align="center"><a href="#what-i-build">What I build</a> · <a href="#working-demos">Working demos</a> · <a href="#how-i-work">How I work</a> · <a href="#contact">Contact</a></p>

---

## What I build

Not generic "AI services" — each build is a working system with validation, error handling and logging, and a handover your team can actually use.

| Service | What it does |
|---|---|
| **Lead-flow automation** | Forms, inboxes & ad leads → dedupe → AI classify & score → Sheets/CRM → instant alert → follow-up |
| **Email triage & draft replies** | Inbox mail classified (urgent / needs reply / FYI / promo), labelled & logged — replies drafted for your approval, never sent on their own |
| **WhatsApp AI assistants** | Answers from your own prices & policies, qualifies, books, logs every chat to Sheets/CRM, human handoff when needed |
| **Invoice & document reading** | Invoices, forms & documents → clean, validated, structured rows your tools can use — duplicates removed |
| **AI data extraction & cleanup** | Messy CSVs & lists → cleaned, deduped and AI-enriched; scraping & list cleanup |
| **Automatic reports** | Scheduled reports pulled from your tools — spend, sales, leads — with a plain AI summary in your inbox |
| **FAQ chatbots** | Answers only from your own FAQs & documents, with a human handoff when the answer isn't there |
| **Inbound voice receptionists** | Answers inbound calls, takes the details, routes or books — inbound only, no outbound calling |
| **Workflow fixes & rescues** | Broken n8n / Make automations diagnosed, rebuilt & monitored with failure alerts |

Not sold: outbound calling agents, voice for healthcare, production-scale RAG, anti-bot scraping, full apps.

## Working demos

Don't take the table above on faith — run the code. Ten published demos, each with its test results in the repo.

| Demo | What it proves | Status |
|---|---|---|
| **[Inbound Lead Triage](https://github.com/ForeThinq/demo-lead-triage-n8n)** | Form → dedupe → AI score (HOT / WARM / COLD) → Google Sheets → instant Gmail alert, with an error workflow behind it | Tested — two-model version retested 28 Nov 2026 in local n8n: full test list passed in Asia/Kolkata and UTC, live Gemini scoring on Gemini 4 Hydrogen (main) with 3.5 Flash-Lite backup, Sheets/Gmail stubbed — see the repo's Tested on |
| **[AI Email Triage + Draft Replies](https://github.com/ForeThinq/demo-email-triage-n8n)** | Gmail → classify (URGENT / NEEDS_REPLY / FYI / PROMO) → label → Sheets log → reply drafted, never sent | Tested — 20/20 unit tests, live classification 7 of 8 correct, ran in n8n with stubbed nodes; a live run on a real inbox is still pending |
| **[AI Data Extraction](https://github.com/ForeThinq/demo-ai-data-extraction)** | Messy invoice files → one clean, deduped CSV, with a needs-review file for anything doubtful | Live-tested — 10/10 unit tests, and a live run matched the expected output exactly |
| **[WhatsApp AI Assistant](https://github.com/ForeThinq/demo-whatsapp-assistant-n8n)** | Salon questions answered only from the salon's own price list — a validator blocks invented prices and services, and hands off to the owner instead of guessing | Tested — 23/23 unit tests, 6 of 6 live model runs, ran in n8n with stubbed nodes; a live run on a real WhatsApp number is still pending |
| **[Marketing Attribution + Lead Engine](https://github.com/ForeThinq/demo-marketing-attribution-n8n)** | Stubbed ad metrics from 3 platforms → daily spend / clicks / CPL report (figures computed in code, AI writes the narrative only), plus lead intake with phone/email dedupe and weighted round-robin to sales reps | Tested — 32/32 unit tests, 12/12 in-n8n stub run; real ad-platform APIs and a real WhatsApp send are still pending |
| **[Scraping + Data Cleanup](https://github.com/ForeThinq/demo-scraping-cleanup-n8n)** | Public listings feed → clean, validate, dedupe by URL, enrich, append to Sheets — no AI node, all cleaning in code | Tested — 27/27 unit tests, stub run clean including a live Hacker News Algolia fetch; a real Google Sheet write is still pending |
| **[Booking + Reminders + Review Requests](https://github.com/ForeThinq/demo-booking-reminders-n8n)** | Booking events → confirm, remind, request the review, draft the review reply — slot conflicts and duplicates caught, every outcome logged | Tested — 46/46 unit tests, 14/14 in-n8n stub run; real Gmail sends and a real bookings feed are still pending |
| **[FAQ Chatbot](https://github.com/ForeThinq/demo-faq-chatbot-n8n)** | Customer questions answered by AI from the business's own FAQ sheet only, source named on every answer, uncovered questions handed to a human | Tested — 64/64 unit tests, 15/15 in-n8n stub run; a real questions feed and real Gmail sends are still pending |
| **[Voice Receptionist](https://github.com/ForeThinq/demo-voice-receptionist-n8n)** | Inbound AI receptionist backend (Vapi + n8n): books appointments against a one-crew calendar, takes messages, emails the owner a summary of every call | Tested — 82/82 unit tests in Asia/Kolkata and UTC, 20/20 in-n8n stub run; a real phone number and test call are still pending |
| **[Auto Reports](https://github.com/ForeThinq/demo-auto-reports-n8n)** | One Google Sheet → daily 07:00 email report: sales figures computed in code, AI writes the narrative only, every cited figure checked, low-stock and reorder list included | Tested — 89/89 unit tests in Asia/Kolkata and UTC, 13/13 in-n8n stub run; a real Google Sheet and real Gmail sends are still pending |

## How I work

1. **Audit** — we map where leads or data are leaking today.
2. **Scope** — you approve a fixed price before any build starts.
3. **Build** — the system is built inside your own accounts and tools.
4. **Handover** — you get alerts, documentation, a walkthrough and fix support.

- ✅ Fixed price agreed before work starts — a small paid test is welcome
- ✅ Built inside **your** accounts (your n8n/Make, your Sheets/CRM, your WhatsApp number)
- ✅ Every client workflow ships with error alerts, a README, and a walkthrough video
- ✅ Payments via Wise / UPI

## Contact

<p align="center"><strong>Send me the workflow that is wasting your time.</strong></p>
<p align="center">Tell me where leads, messages or data currently fall through — I'll reply with what I would automate first, and what I would not automate yet.</p>

<p align="center">
  <a href="mailto:forethinq@gmail.com"><img src="./assets/badges/email.svg" alt="Email"/></a>
  <a href="https://www.reddit.com/user/ForeThinq/"><img src="./assets/badges/reddit.svg" alt="Reddit"/></a>
  <a href="https://community.n8n.io/u/forethinq"><img src="./assets/badges/n8n-community.svg" alt="n8n Community"/></a>
</p>

<p align="center"><sub>Fixed price · Built in your accounts · Working worldwide</sub></p>
