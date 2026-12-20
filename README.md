<p align="center">
  <img src="assets/brand/forethinq-github-banner.svg" alt="FORETHINQ — AI Automation &amp; Workflow Systems Studio" width="100%" />
</p>

<p align="center">
  <strong>n8n / Make automations + AI integrations for businesses that run on leads.</strong><br />
  Systems that catch every lead, qualify it, and follow up automatically — built inside your own accounts, verified in deterministic code, and backed by instant failure alerts.
</p>

<p align="center">
  <a href="mailto:forethinq@gmail.com">
    <img src="assets/badges/status-available.svg" alt="Available Worldwide" />
  </a>
  <a href="mailto:forethinq@gmail.com">
    <img src="assets/badges/pricing.svg" alt="Fixed Price · Paid Test Welcome" />
  </a>
  <a href="mailto:forethinq@gmail.com">
    <img src="assets/badges/email-contact.svg" alt="Email FORETHINQ" />
  </a>
  <a href="https://forethinq.github.io/Forethinq/">
    <img src="assets/badges/website.svg" alt="FORETHINQ Website" />
  </a>
</p>

---

## Core Stack

<p align="left">
  <img src="assets/badges/stack-n8n.svg" alt="n8n" />
  <img src="assets/badges/stack-make.svg" alt="Make" />
  <img src="assets/badges/stack-gemini.svg" alt="Gemini" />
  <img src="assets/badges/stack-python.svg" alt="Python" />
  <img src="assets/badges/stack-node.svg" alt="Node.js" />
  <img src="assets/badges/stack-whatsapp.svg" alt="WhatsApp Cloud API" />
  <img src="assets/badges/stack-vapi.svg" alt="Vapi" />
  <img src="assets/badges/stack-sheets.svg" alt="Sheets & CRM" />
</p>

---

## What I Build

| # | System | What It Automates |
|---|---|---|
| **01** | **Lead-Flow Automation** | Forms, inboxes & ad leads → dedupe → AI classify & score → Sheets/CRM → instant alert → follow-up |
| **02** | **Email Triage & Draft Replies** | Classifies mail (`URGENT` / `NEEDS_REPLY` / `FYI` / `PROMO`), labels & logs — drafts replies for approval, never auto-sent |
| **03** | **WhatsApp AI Assistants** | Answers strictly from your prices & policies, qualifies, books appointments, logs every chat, human handoff when needed |
| **04** | **Invoice & Document Reading** | Invoices, forms & documents → clean, validated, duplicate-free structured rows with exceptions flagged for review |
| **05** | **AI Data Extraction & Cleanup** | Messy CSVs, lists & public feeds → cleaned, URL/email-deduped, validated, and enriched |
| **06** | **Automatic Scheduled Reports** | Scheduled spend, sales & lead briefings — figures computed in deterministic code, AI writes only the plain-English summary |
| **07** | **Grounded FAQ Chatbots** | Answers strictly from your own FAQs & docs, citing the source on every answer and escalating uncovered questions to a human |
| **08** | **Inbound Voice Receptionists** | Answers inbound calls 24/7, captures details, books against your live calendar, and emails a call summary (inbound only) |
| **09** | **Workflow Fixes & Rescues** | Broken n8n / Make automations diagnosed, rebuilt cleanly, and hardened with automated failure alerts |

> **Focused Scope:** To keep every system reliable, I intentionally do **not** take on outbound cold-calling agents, healthcare voice bots, production-scale RAG, anti-bot scraping, or full custom apps.

---

## Production Demos & Public Repositories

### Leads & Revenue
| Repository | Architecture & Built-In Safeguards |
|---|---|
| [demo-lead-triage-n8n](https://github.com/ForeThinq/demo-lead-triage-n8n) | Inbound form → dedupe → Gemini AI intent score (`HOT` / `WARM` / `COLD`) → Sheets → instant Gmail alert, backed by a dedicated error workflow. |
| [demo-marketing-attribution-n8n](https://github.com/ForeThinq/demo-marketing-attribution-n8n) | Multi-platform ad metrics (3 platforms) → daily spend/clicks/CPL report (code-computed math, AI narrative only) + phone/email dedupe and weighted round-robin rep routing. |

### AI Assistants & Inbox Ops
| Repository | Architecture & Built-In Safeguards |
|---|---|
| [demo-whatsapp-assistant-n8n](https://github.com/ForeThinq/demo-whatsapp-assistant-n8n) | WhatsApp Business Cloud API + Gemini AI assistant grounded strictly in the business's rate card (validator blocks invented prices/services), books slots, logs chats, hands off to owner. |
| [demo-email-triage-n8n](https://github.com/ForeThinq/demo-email-triage-n8n) | Gmail AI classifier + approval-only draft generator (`URGENT` / `NEEDS_REPLY` / `FYI` / `PROMO`) with automatic labeling and logging. |
| [demo-faq-chatbot-n8n](https://github.com/ForeThinq/demo-faq-chatbot-n8n) | Grounded FAQ assistant that cites the exact source entry on every answer and routes uncovered questions to a human. |

### Data, Documents & Reporting
| Repository | Architecture & Built-In Safeguards |
|---|---|
| [demo-auto-reports-n8n](https://github.com/ForeThinq/demo-auto-reports-n8n) | Daily 07:00 sales & inventory email brief: all figures computed in code, every cited number verified, plus low-stock and reorder alerts. |
| [demo-ai-data-extraction](https://github.com/ForeThinq/demo-ai-data-extraction) | Single-file Python (`extract.py`) + Gemini pipeline extracting invoice number, date, vendor, customer, and total into a clean deduped CSV + separate needs-review file. |
| [demo-scraping-cleanup-n8n](https://github.com/ForeThinq/demo-scraping-cleanup-n8n) | Zero-AI deterministic code pipeline that validates, deduplicates by URL, enriches, and appends public listings feeds. |

### Voice, Bookings & Open Resources
| Repository | Architecture & Built-In Safeguards |
|---|---|
| [demo-voice-receptionist-n8n](https://github.com/ForeThinq/demo-voice-receptionist-n8n) | Inbound Vapi + n8n AI receptionist that books appointments against a live single-crew calendar, takes messages, and emails the owner a summary after every call. |
| [demo-booking-reminders-n8n](https://github.com/ForeThinq/demo-booking-reminders-n8n) | Full booking lifecycle (confirm → remind → request review → draft review reply) with slot-conflict detection, deduplication, and outcome logging. |
| [Skills-Catalog](https://github.com/ForeThinq/Skills-Catalog) | Curated web directory of 60 high-utility agent skills — what each does, who built it, and where to get it. **[Open Live Catalog ↗](https://forethinq.github.io/Skills-Catalog/)** |

---

## How I Work

1. **Audit** — Map exactly where leads, hours, or data are leaking today.
2. **Scope** — You approve a clear, **fixed price** before any build starts (small paid test projects welcome).
3. **Build** — Everything is built inside **your own accounts** (your n8n/Make instance, Sheets/CRM, inbox, WhatsApp number). Zero vendor lock-in.
4. **Handover** — Ships with automated failure/error alerts, clean documentation (`README`), a recorded walkthrough video, and post-launch fix support.

**Settlement:** Fixed price upfront · Payments accepted via **Wise / UPI** · Working worldwide.

---

## Get in Touch

- **Email:** [forethinq@gmail.com](mailto:forethinq@gmail.com)
- **Reddit:** [u/forethinq](https://www.reddit.com/user/forethinq)
- **n8n Community:** `@forethinq`
- **GitHub:** [github.com/ForeThinq](https://github.com/ForeThinq)
