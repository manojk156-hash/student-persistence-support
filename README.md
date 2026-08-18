# Student Persistence Support

An AI-powered early-alert system for academic advising built on n8n, Airtable, and Claude AI.

## Overview

This system watches for student risk signals in real time, assesses their severity, and takes action: autonomously supporting low-risk cases or escalating ambiguous situations to advisors for human judgment.

**Core Design:** AI amplifies advisors rather than replacing them. Routine cases flow through automatically. High-risk or sensitive cases trigger human review.

## Project Structure

```
.
├── workflows/              # n8n workflow definitions (JSON)
│   ├── Advisor_Digest_Agentv1_working.json
│   └── Agent1_Intake_Outreach_v1.json
├── docs/                   # Documentation and strategy
│   ├── Student_Persistence_Support_Release.docx
│   └── Making_It_More_Agentic_-_Three_Ideas.docx
└── README.md
```

## Workflows

### Agent 1: Intake & Outreach
Monitors incoming risk signals and decides: handle autonomously (low-risk) or escalate to advisor (ambiguous/high-risk). Uses Claude Haiku 4.5 for risk assessment and generates personalized, supportive outreach messages.

### Agent 2: Advisor Digest
Runs daily to summarize agent activity, pending reviews, and risks. Sends a 4-section plain-text email to advisors covering actions taken, items awaiting approval, watch-outs, and priorities.

## Documentation

- **Student_Persistence_Support_Release.docx** — Complete system overview, deployment guide, and feature list
- **Making_It_More_Agentic_-_Three_Ideas.docx** — Strategic enhancements (outcome feedback loop, predictive escalation, adaptive resources)

## Getting Started

1. **Prerequisites:**
   - n8n (cloud or self-hosted)
   - Airtable base with required tables
   - Anthropic API key (Claude Haiku)
   - SMTP credentials for email

2. **Setup:**
   - Import workflow JSON files into n8n
   - Configure credentials (Airtable, Anthropic, SMTP)
   - Update advisor IDs in workflows
   - Test with sample signal data

3. **Deploy:**
   - Schedule Agent 2 to run daily
   - Monitor Agent_Run_Logs for decision audit trail

## Development

Feature branches follow the pattern `feature/name`. Each idea for system enhancement gets its own branch and pull request.

## License

MIT
