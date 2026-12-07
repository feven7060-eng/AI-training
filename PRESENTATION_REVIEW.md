# AI Security Military Training: Review of the Original Deck

Deliverable: `AI_Security_Military_Training.pptx` (102 slides, 16:9, fully editable, speaker notes on every content slide, 2 embedded videos).

The original presentation is the web slide deck in this repository (`app/page.tsx` + `app/slides/*`). Every slide in it was carried into the PowerPoint. Nothing was removed. Original slides are labelled **"(original content)"** in each slide's small top heading so you can spot them.

## 1. Already adequately covered (kept, lightly restyled)
| Original slide(s) | Where it is now |
|---|---|
| Follow-along / cover | Opening, slides 1–2 |
| LLM risks: data exposure, hallucination, bias, excessive agency (Slide17) | Module 4, split over 2 slides for readability |
| Hallucination examples: salmon, water, BBC/rocks, tomatoes, urine, Obama (Slide18*) | Module 4, threat 1 examples (3 slides) |
| AI examples: Chevy Tahoe, Bing | Module 4, threat 5 (prompt injection) |
| 4 Essential LLM Rules, Approved vs Prohibited uses | Module 4, "Safe use" |
| Deepfake hero slide, attack vectors, video demo, Singapore Zoom case, verification protocol, incident contacts | Module 6 |
| Social engineering, threat categories, phishing stats/types/video/quiz, USB baiting, password slides | Module 7 (Human Layer) |
| Key takeaways + social links | Closing |

## 2. Needed improvement or more explanation (done)
- **No AI fundamentals.** Added terms, how models learn, strengths and limits. The original "AI training" and "Garbage In, Garbage Out" images now anchor this.
- **Security risks lacked structure.** Each of the 9 threats now follows the same 5-part template: what it means, how it happens, a documented example, consequences, mitigation.
- **Business framing (CEO/CFO/M&A).** Kept as written. The speaker notes give the military equivalent for each item.
- **Misplaced examples:**
  - Facebook "AI language" moved to Module 1 (myth vs reality).
  - Ryanair "AI detectors fooled" moved to Module 6 (detection limits).
  - The original "Model Bias" card uses a deepfake scenario. This is noted for the trainer.
- **Outdated product names.** Bard is now Gemini and Duet AI has been renamed. Noted in the speaker notes; the slide text is unchanged.
- **Password guidance.** Added the current NIST SP 800-63B-4 guidance: length over complexity, no forced resets, use MFA.

## 3. Missing topics added
- **Module 1, AI Fundamentals:** key terms, how models learn, what AI does well and where it fails, myth vs reality.
- **Module 2, AI & Drones:** architecture diagram, computer vision, navigation and sensor fusion, autonomy levels (DoDD 3000.09), applications, security and reliability challenges, two case studies, human oversight principles.
- **Module 3, Advantages:** six advantages, a military vs civilian example table, human-machine teaming.
- **Module 4 additions:**
  - attack-surface lifecycle
  - 9 threat deep-dives
  - adversarial-example visual
  - indirect prompt-injection diagram
  - OWASP LLM Top 10 (2025)
  - defence-in-depth diagram
- **Module 5, Disadvantages:** overreliance (Patriot 2003, plus your GPS image), incorrect predictions (NTSB Uber 2018), privacy (Strava 2018), the black-box problem (husky vs wolf), ethics, law and accountability, autonomous-system risk (Flash Crash), advantage-vs-risk comparison.
- **Module 6 additions:** five deepfake forms, how GANs and face swaps work, image/video/voice cases, incident timeline 2019–2025, military implications, identification cues, practical exercise, detection technologies, verification workflow.
- **Throughout:** discussion questions at the end of every module, a 5-question knowledge check with answers in the notes, and 4 reference slides.

## 4. Repeated, unverifiable or inconsistent content (kept but flagged, as you asked)
Figures marked **†** on the slides could not be traced to a primary source. Their speaker notes say so.
- **Objective statistics:** "91% start with social engineering", "AI improves decision accuracy by 40%", "AI attacks +300% since 2020".
- **Executive LLM statistics:** 85%, 63%, 3.5x, 40%.
- **Original case studies:** M&A leak $2.1B, "European bank" $35M, stock −15%. These are shown next to documented incidents of the same type. The $35M case most likely refers to the 2020 UAE bank voice-clone fraud.
- **Phishing numbers:**
  - Many detail figures are flagged.
  - 36% (Verizon DBIR 2021) and $4.88M are sourced. Note that $4.88M (IBM 2024) is the average cost of any data breach, not phishing specifically.
  - The original text also gives conflicting values (91% vs 36%, $4.65M vs $4.88M).
- **USB:** the 68% and 90% figures are flagged. The 48% figure is sourced (Tischer et al., 2016).
- **Passwords:** 65%, 30% and 45% are flagged. 23M (UK NCSC 2019) and 81% (Verizon DBIR 2017) are sourced.
- **Repetition:** the original Slide2One–Four, Slide3One–Five, Slide5One–Three, Slide7One–Five and Slide12.2One–Five were each the same interactive slide with a different item selected. Each set is now one slide showing all items.

## Before you present
1. **Incident Reporting Contacts slide:**
   - The phone number is still a placeholder (`+251..............`).
   - `security.gov` addresses look like examples.
   - Replace them with the real contacts.
2. Decide whether to present or hide the † figures.
3. Check that the embedded videos play on the training laptop. They are embedded, not linked.
