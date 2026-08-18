# Idea 3: Adaptive Resource Recommendation Engine

## Summary
Personalize resource recommendations based on student profile, learning style, and history of success instead of just signal type.

## The Problem
Right now, Agent 1 finds resources by matching signal type to resource category:
- Low grades → tutoring
- Attendance drop → counseling
- Engagement drop → writing center

But students are different. One student thrives with in-person tutoring; another needs async video because they work. One has had counseling before and knows it works; another is skeptical and won't engage if we push too hard.

Current matching is one-size-fits-all. Better matching = higher engagement and better outcomes.

## What It Is

### 1. Enrich the Resources Schema
Expand the Resources table with metadata that captures fit:
- **delivery_format**: in-person, async video, 1-on-1 chat, group workshop
- **time_commitment_minutes**: 30, 60, 90, 120
- **prerequisite_engagement_level**: low (no prior contact needed), medium, high (requires buy-in)
- **target_student_profile**: first-gen students, working students, high-ability low-effort, visual learners, etc.
- **historical_success_rate_percent**: 70%, 65%, 45%, etc. (from Idea #1 feedback loop)

### 2. Enrich Student Profiles
Track student context in Student_Behavior_State or a new Student_Profile table:
- **work_hours_per_week**: 0, 10, 20, 40
- **has_transportation**: yes/no (affects in-person vs. remote)
- **learning_style_preference**: visual, auditory, kinesthetic
- **prior_engagement_with_support**: never used, tried once, regular user
- **historical_resource_success**: which resources have helped them in the past
- **response_to_outreach**: quick responder, slow responder, non-responder (inform timing)

### 3. Smart Ranking in Agent 1
Modify Agent 1's system prompt to ask Claude:
```
"Which 1–2 resources will THIS SPECIFIC STUDENT actually use and find helpful?
Weight recommendations by fit, not just relevance.

This student works 20 hours/week and has never used in-person tutoring.
Recommend async video tutoring instead, even though in-person has a higher overall success rate.

This student has used counseling before and showed improvement. Prioritize it again,
even if this signal typically maps to tutoring."
```

Claude ranks recommendations by:
- **Relevance**: Does this resource match the signal? (high weight)
- **Fit**: Does this resource match the student's life/style? (high weight)
- **History**: Has this student succeeded with this resource before? (high weight)
- **Success rate**: What's the outcome rate for students like this? (medium weight)

### 4. Learning Loop
Feed outcome data back (like in Idea #1) so the system learns:
```
"For working students (20+ hours/week):
- Async tutoring: 80% positive outcome
- In-person tutoring: 40% positive outcome

For first-gen students:
- 1-on-1 counseling: 85% positive outcome
- Group workshops: 60% positive outcome"
```

Claude uses this for continuous recommendation refinement.

## Why It Matters
- **Higher engagement** = better outcomes
- Tailored recommendations feel personalized (because they are), not generic
- Students more likely to actually use a resource when it fits their life and learning style
- Continuous improvement: system learns which recommendations land for which cohorts
- Over time, dramatic improvements in intervention success rates

## Implementation Details
- **Complexity:** Medium
- **Timeline:** 1 week to wire up (schema expansion + prompt engineering)
- **Dependencies:** Enriched Resources table, enhanced Student_Profile data, Claude for ranking logic
- **First Deploy:** Week 1: Expand schema and add metadata; Week 2: Modify Agent 1 prompt; Week 3: Test and monitor

## Success Metrics
- Week 1: Personalized recommendations live
- Week 2: Anecdotal feedback from advisors ("recommendations feel more targeted")
- Week 4: First outcome data shows higher success rate for adaptive vs. non-adaptive matching
- Month 2: 20–30% improvement in intervention success rate for matched vs. generic recommendations
- Month 3: Clear patterns emerge ("async tutoring works best for working students," etc.)

## Data Requirements
- Resources table with delivery format and time commitment metadata
- Student profiles with work hours, learning style, prior support engagement
- (Optional but valuable) Historical outcome data from Idea #1

## Practical Examples

### Example 1: Working Student with Low Grades
- Signal: Low exam grade
- Condition: Works 25 hours/week, has never used tutoring, prefers online
- Generic recommendation: "Sign up for tutoring" → Unlikely to engage
- Adaptive recommendation: "Quick 15-minute async video on the exam topic + optional 1-on-1 chat Thursday evening" → Much more likely to engage

### Example 2: First-Gen Student with Attendance Drop
- Signal: Missed 3 classes
- Condition: First-generation, very responsive to advisors, benefits from personal connection
- Generic recommendation: "Go to writing center" → May not see relevance
- Adaptive recommendation: "Let's connect with a peer mentor who's also first-gen. They've found study groups really helpful for staying on track." → Much more likely to respond

## Related Ideas
- Builds on Idea #1 (outcome feedback) for success rate data
- Complements Idea #2 (predictive escalation) to improve early interventions
- When combined with Idea #1, creates a virtuous cycle: better recommendations → higher success → better learning → even better recommendations
