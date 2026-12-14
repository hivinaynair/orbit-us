# @repo/quiz

Validated questionnaires and their scoring. Never reword items: validity depends on exact text.

| Instrument                        | Items | Use                              | Commercial use            |
| --------------------------------- | ----- | -------------------------------- | ------------------------- |
| CSI-4 (Funk & Rogge 2007)         | 4     | Relationship health bands        | Ask authors before launch |
| ECR-S (Wei et al. 2007)           | 12    | Attachment anxiety and avoidance | Ask authors before launch |
| Mini-IPIP (Donnellan et al. 2006) | 20    | Big Five, quick                  | Public domain             |
| IPIP Big-Five markers             | 50    | Big Five, full                   | Public domain             |

- CSI-4 shows four bands; only the 13.5 cut-off is validated, the 7 and 18 lines are our choice.
- ECR-S: lead with the two dimensions; the style label uses the scale midpoint (our choice).
- Sky types: 16 OrbitUs types from Big Five scores (McCrae & Costa 1989 mapping). Never call them
  MBTI or Myers-Briggs, never derive them from signs.
- `chronotype()`: MCTQ mid-sleep on free days corrected for sleep debt, plus social jetlag.
- `pairInsights()`: actor/partner-based tips citing `@repo/research`; no compatibility percentage.
- `KNOW_ME`: 24 "how well do you know me" prompts in English and Hindi, written by us.
