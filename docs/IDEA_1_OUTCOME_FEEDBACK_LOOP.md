# Idea 1: Outcome Feedback Loop

## Summary
Track whether interventions work and feed learnings back into Agent 1's decision logic so it improves over time.

## The Problem
Agent 1 currently makes escalation decisions based on risk level and heuristics. But it has no visibility into whether those decisions actually work. Did the tutoring resource we recommended help the student improve? Did the counseling referral lead to engagement? 

The system doesn't learn from outcomes—that knowledge stays with advisors' experience only.

## What It Is

### 1. New Table: Outreach_Response_Log
Track whether a student responded to outreach and whether their behavior changed:
- Response received (yes/no)
- Engagement improvement (grades up, attendance improved, assignments completed)
- Timeline to positive outcome (days/weeks)

Advisors or an automated system (e.g., checking grade/attendance data nightly) log these outcomes.

### 2. Weekly Reporting Agent
Runs every Sunday to analyze outreach outcomes from the past week. Calculates success rates by:
- **Signal type** (missed classes vs. low grades vs. engagement drop)
- **Student segment** (first-year vs. sophomore, major, etc.)
- **Resource type** (tutoring, counseling, writing center, etc.)

Produces a summary report: "Tutoring for low-grade signals shows 70% positive response rate; counseling for attendance issues shows 65%."

### 3. Feedback into Agent 1
Inject these insights into Agent 1's system prompt each week:
```
"Students with low engagement + tutoring resource have a 70% positive response rate. 
Students with low grades + peer tutoring show 65% improvement vs. 45% for solo tutoring."
```

Agent 1 uses these real success metrics to refine recommendations.

## Why It Matters
- Agent 1 becomes smarter over time
- More targeted outreach based on what actually works
- Higher success rates and better advisor resource allocation
- Continuous improvement cycle: outcomes → learning → better decisions

## Implementation Details
- **Complexity:** Medium
- **Timeline:** 2–3 weeks of data collection before patterns emerge
- **Dependencies:** Outcome tracking in Airtable, new reporting n8n workflow
- **First Deploy:** Week 1: Add tracking table; Week 2: Build reporting agent; Week 3: Integrate feedback loop

## Success Metrics
- Week 4+: First success rate reports available
- Week 8+: Agent 1 recommendations visibly improve based on outcome data
- Month 3: 15–20% increase in intervention success rate

## Related Ideas
- Builds foundation for Ideas #2 and #3 (predictive escalation and adaptive resources both rely on outcome tracking)
