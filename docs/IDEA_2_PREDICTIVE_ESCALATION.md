# Idea 2: Predictive Escalation & Pattern Detection

## Summary
Add an always-on agent that predicts which students will disengage and auto-generates proactive alerts before crisis hits.

## The Problem
The current system is reactive: it waits for a student to miss three classes or get a D on a test before generating a signal. By then, the intervention window may be closing.

In education, small drops compound quickly—a student who misses one class often misses two, then five, then drops out. We need to detect the trajectory *before* the crisis.

## What It Is

### 1. Scan the Entire Cohort (Weekly)
New "Pattern Detection" agent runs every Sunday (e.g., 10 PM) and queries the Student_Behavior_State table:
- Look for engagement trends across all students
- Identify patterns:
  - 3-week absence streak
  - Sharp grade drop (B → D in one assignment)
  - Assignment submission rate falling below 70%
  - No engagement in the last 7 days
  - Gradual disengagement over 2 weeks

### 2. Predictive Scoring
Ask Claude to score each student's risk trajectory:
- Are they stable, trending down, or in free fall?
- Which students are on the verge of dropping out in the next 2–4 weeks?
- What early signals suggest they're about to check out?

Output: Risk score (Low/Medium/High) + confidence + timeline ("will likely disengage in 3 weeks").

### 3. Auto-Generate Synthetic Signals
For students flagged as high-risk (even if no immediate crisis signal exists), create a synthetic signal in Signal_Events:
```
Signal Type: "Predictive Alert: Trend Analysis Shows Early Disengagement Risk"
Severity: High
Details: "Student showing 3 consecutive low-engagement days + incomplete assignment streak. 
At risk of disengagement in ~2 weeks if not intervened."
```

Feed into Agent 1's normal queue—advisors see predictive alerts alongside reactive ones.

### 4. Show on Advisor Digest
Agent 2's digest now includes a **"Heads Up"** section:
```
Students Not Yet in Crisis, But At Risk:
- Student A: Trend shows 2-week disengagement arc. Intervention window: 2 weeks.
- Student B: Grade trajectory suggests dropping next exam if no support. Intervention window: 1 week.
```

Advisors can get ahead of the curve.

## Why It Matters
- **Shifts from reactive to proactive**
- Intercepts students in a conversation-friendly window before they hit crisis
- Especially powerful early in semester when small adjustments prevent semester-long disengagement
- Reduces number of escalated high-risk cases (because issues are caught earlier and smaller)

## Implementation Details
- **Complexity:** Medium-High
- **Timeline:** Immediate if you have historical data; 2 weeks of baseline data if starting fresh
- **Dependencies:** Historical Student_Behavior_State data, Claude for pattern analysis and scoring
- **First Deploy:** Week 1: Set up pattern detection logic; Week 2: Test with historical data; Week 3: Deploy as scheduled job; Week 4: Monitor effectiveness

## Success Metrics
- Week 1: Predictive alerts generated for high-risk students
- Week 4: Advisors report "caught 3 students before they disengaged"
- Month 3: 30% reduction in "high-risk" escalations (caught earlier as predictive alerts)
- Month 3: Improved intervention success (caught at better timing)

## Data Requirements
- At least 2 weeks of Student_Behavior_State history (attendance, grades, submissions, engagement flags)
- Engagement scoring system (optional but improves accuracy)

## Related Ideas
- Builds on Idea #1 (outcome feedback loop) for accuracy
- Complements Idea #3 (adaptive resources) for personalized intervention recommendations
