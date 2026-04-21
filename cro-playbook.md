# CRO Playbook — AXIS Chlover

> Conversion Rate Optimization playbook based on detected routes and architecture

## Project Overview

AXIS Chlover is a library built with Markdown. It contains 94 files across 1 top-level directories. It defines 31 domain models.

## Core Conversion Events

| Event | Description | Priority |
|-------|------------|----------|
| First Install | User installs/clones for the first time | Critical |
| First Run | User runs the tool successfully | Critical |
| First Value | User generates useful output | High |
| Return Usage | User comes back within 7 days | High |
| Share/Recommend | User shares or recommends | Medium |
| Contribute | User opens issue or PR | Medium |

## Optimization Experiments

### Experiment 1: Onboarding Flow

- **Hypothesis**: A guided first-run wizard will increase first-value moment by 35%
- **Metric**: Features used in first session, time to first successful output
- **Context**: 0 API endpoints — users need a path through the complexity
- **Variants**: A: Self-discovery | B: Step-by-step first-run guide with progress indicator
- **Duration**: 3 weeks

## Metrics to Track

| Metric | Source | Target |
|--------|--------|--------|
| Install rate | npm/registry analytics | +20% MoM |
| First-run success rate | Telemetry (opt-in) | > 90% |
| Time to first value | Telemetry (opt-in) | < 5 minutes |
| 7-day retention | Telemetry (opt-in) | > 40% |
| GitHub star rate | GitHub API | +10% MoM |
| Issue response time | GitHub API | < 24 hours |
| Documentation bounce rate | Analytics | < 40% |
