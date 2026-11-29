<p align="center">
  <img src="assets/forethinq-github-banner.svg" alt="FORETHINQ — AI Automation &amp; Workflow Systems Studio" width="100%" />
</p>

<p align="center">
  <strong>n8n / Make automations + AI integrations for businesses that run on leads.</strong><br />
  Systems that catch every lead, qualify it, and follow up automatically — built inside your own accounts, verified in deterministic code, and backed by instant failure alerts.
</p>

<p align="center">
  <a href="mailto:forethinq@gmail.com">
    <img src="https://img.shields.io/badge/Status-Available%20Worldwide-8AB8F4?style=for-the-badge&labelColor=070B14" alt="Available Worldwide" />
  </a>
  <a href="mailto:forethinq@gmail.com">
    <img src="https://img.shields.io/badge/Pricing-Fixed%20Price%20%C2%B7%20Paid%20Test%20Welcome-DCEBFF?style=for-the-badge&labelColor=070B14" alt="Fixed Price · Paid Test Welcome" />
  </a>
  <a href="mailto:forethinq@gmail.com">
    <img src="https://img.shields.io/badge/Email-forethinq%40gmail.com-609AEF?style=for-the-badge&labelColor=070B14" alt="Email FORETHINQ" />
  </a>
  <a href="https://forethinq.github.io/Forethinq/">
    <img src="https://img.shields.io/badge/Website-forethinq.github.io-8AB8F4?style=for-the-badge&labelColor=070B14" alt="FORETHINQ Website" />
  </a>
</p>

---

## Core Stack

<p align="left">
  <img src="https://img.shields.io/badge/n8n-0C121F?style=flat-square&logo=n8n&logoColor=8AB8F4" alt="n8n" />
  <img src="https://img.shields.io/badge/Make-0C121F?style=flat-square&logo=make&logoColor=DCEBFF" alt="Make" />
  <img src="https://img.shields.io/badge/Google%20Gemini-0C121F?style=flat-square&logo=googlegemini&logoColor=8AB8F4" alt="Gemini" />
  <img src="https://img.shields.io/badge/Python-0C121F?style=flat-square&logo=python&logoColor=DCEBFF" alt="Python" />
  <img src="https://img.shields.io/badge/JavaScript%20%2F%20Node.js-0C121F?style=flat-square&logo=nodedotjs&logoColor=8AB8F4" alt="Node.js" />
  <img src="https://img.shields.io/badge/WhatsApp%20Cloud%20API-0C121F?style=flat-square&logo=whatsapp&logoColor=DCEBFF" alt="WhatsApp Cloud API" />
  <img src="https://img.shields.io/badge/Vapi%20Voice-0C121F?style=flat-square&logoColor=8AB8F4" alt="Vapi" />
  <img src="https://img.shields.io/badge/Google%20Sheets%20%2F%20CRM-0C121F?style=flat-square&logo=googlesheets&logoColor=DCEBFF" alt="Sheets & CRM" />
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
| [demo-lead-triage-n8n](https://www.google.com/search?q=https://github.com/ForeThinq/demo-lead-triage-n8n) | Inbound form → dedupe → Gemini AI intent score (`HOT` / `WARM` / `COLD`) → Sheets → instant Gmail alert, backed by a dedicated error workflow. |
| [demo-marketing-attribution-n8n](https://www.google.com/search?q=https://github.com/ForeThinq/demo-marketing-attribution-n8n) | Multi-platform ad metrics (3 platforms) → daily spend/clicks/CPL report (code-computed math, AI narrative only) + phone/email dedupe and weighted round-robin rep routing. |

### AI Assistants & Inbox Ops
| Repository | Architecture & Built-In Safeguards |
|---|---|
| [demo-whatsapp-assistant-n8n](https://www.google.com/search?q=https://github.com/ForeThinq/demo-whatsapp-assistant-n8n) | WhatsApp Business Cloud API + Gemini AI assistant grounded strictly in the business's rate card (validator blocks invented prices/services), books slots, logs chats, hands off to owner. |
| [demo-email-triage-n8n](https://www.google.com/search?q=https://github.com/ForeThinq/demo-email-triage-n8n) | Gmail AI classifier + approval-only draft generator (`URGENT` / `NEEDS_REPLY` / `FYI` / `PROMO`) with automatic labeling and logging. |
| [demo-faq-chatbot-n8n](https://www.google.com/search?q=https://github.com/ForeThinq/demo-faq-chatbot-n8n) | Grounded FAQ assistant that cites the exact source entry on every answer and routes uncovered questions to a human. |

### Data, Documents & Reporting
| Repository | Architecture & Built-In Safeguards |
|---|---|
| [demo-auto-reports-n8n](https://www.google.com/search?q=https://github.com/ForeThinq/demo-auto-reports-n8n) | Daily 07:00 sales & inventory email brief: all figures computed in code, every cited number verified, plus low-stock and reorder alerts. |
| [demo-ai-data-extraction](https://www.google.com/search?q=https://github.com/ForeThinq/demo-ai-data-extraction) | Single-file Python (`extract.py`) + Gemini pipeline extracting invoice number, date, vendor, customer, and total into a clean deduped CSV + separate needs-review file. |
| [demo-scraping-cleanup-n8n](https://www.google.com/search?q=https://github.com/ForeThinq/demo-scraping-cleanup-n8n) | Zero-AI deterministic code pipeline that validates, deduplicates by URL, enriches, and appends public listings feeds. |

### Voice, Bookings & Open Resources
| Repository | Architecture & Built-In Safeguards |
|---|---|
| [demo-voice-receptionist-n8n](https://www.google.com/search?q=https://github.com/ForeThinq/demo-voice-receptionist-n8n) | Inbound Vapi + n8n AI receptionist that books appointments against a live single-crew calendar, takes messages, and emails the owner a summary after every call. |
| [demo-booking-reminders-n8n](https://www.google.com/search?q=https://github.com/ForeThinq/demo-booking-reminders-n8n) | Full booking lifecycle (confirm → remind → request review → draft review reply) with slot-conflict detection, deduplication, and outcome logging. |
| [Skills-Catalog](https://www.google.com/search?q=https://github.com/ForeThinq/Skills-Catalog) | Curated web directory of 60 high-utility agent skills — what each does, who built it, and where to get it. **[Open Live Catalog ↗](https://www.google.com/search?q=https://forethinq.github.io/Skills-Catalog/)** |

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
- **Reddit:** [u/forethinq](https://www.google.com/search?q=https://www.reddit.com/user/forethinq)
- **n8n Community:** `@forethinq`
- **GitHub:** [github.com/ForeThinq](https://github.com/ForeThinq)
