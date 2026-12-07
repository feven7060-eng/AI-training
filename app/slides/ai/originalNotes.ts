// Trainer notes for the ORIGINAL slides. Attached here so the original slide
// files stay unchanged. Shown in the notes panel (press N).

import { attachNotes } from '../../components/ai/ui';
import Slide1_1 from '../Slide1.1';
import Slide2One from '../Slide2One';
import Slide2Two from '../Slide2Two';
import Slide2Three from '../Slide2Three';
import Slide2Four from '../Slide2Four';
import Slide16 from '../Slide16';
import Slide17 from '../Slide17';
import Slide18 from '../Slide18';
import Slide18Three from '../Slide18Three';
import Slide18Four from '../Slide18Four';
import Slide18Five from '../Slide18Five';
import Slide18Six from '../Slide18Six';
import Slide18Seven from '../Slide18Seven';
import Slide18Eight from '../Slide18Eight';
import Slide18Nine from '../Slide18Nine';
import Slide18Ten from '../Slide18Ten';
import Slide18Eleven from '../Slide18Eleven';
import SlideAiExampleTahoe from '../SlideAiExampleTahoe';
import Slide19 from '../Slide19';
import Slide20 from '../Slide20';
import Slide21 from '../Slide21';
import Slide22 from '../Slide22';
import Slide20One from '../Slide22One';
import Slide23 from '../Slide23';
import Slide23One from '../Slide23One';
import Slide23_2 from '../Slide23.2';
import Slide24 from '../Slide24';

const UNVERIFIED = 'Trainer caution: this figure is from the original deck and could not be traced to a primary source — present it as indicative, or omit.';

attachNotes(Slide1_1, 'Welcome participants. Purpose: understand AI, its use in drones and military systems, its advantages, how it can be attacked, its built-in risks, and deepfakes — with a focus on security and responsible use. Press N to hide or show these notes; use the arrow keys to navigate.');

const objectives = `Four objectives match the course content: (1) Drone technology and AI — AI fundamentals, drone architecture, autonomy and human control; (2) Advantages and military applications; (3) Artificial intelligence security — hallucinations, algorithmic bias, a prompt-injection example and data leakage; (4) Deepfakes and information warfare. Each statistic is sourced: DoD Directive 3000.09 (25 Jan 2023); DeepMind blog (Jul 2016); Buolamwini & Gebru, Gender Shades (2018); Nightingale & Farid, PNAS (2022).`;
[Slide2One, Slide2Two, Slide2Three, Slide2Four].forEach((s) => attachNotes(s, objectives));


attachNotes(Slide16, 'Start of the AI Security section. Structure: attack surface → original LLM-risk slides → threat deep-dives on hallucinations, algorithmic bias and data privacy/leakage (what / how / documented example / consequences / mitigation) → the original Chevrolet chatbot prompt-injection example → original LLM rules and guidelines.');
attachNotes(Slide17, 'Military framing: replace "CEO/CFO" with "commander / staff officer" and "acquisition strategy" with "operation plan" — the risk is identical. Note: the "Model Bias" card uses a deepfake-voice scenario, which illustrates impersonation (Deepfakes module); bias itself is explained on Threat 2. Excessive agency = an AI agent doing more than asked; OWASP LLM06:2025. Original case studies (M&A leak $2.1B, European bank $35M, stock −15%) could not be matched to public records — see the "Documented Incidents" slide that follows for citable equivalents.');
attachNotes(Slide18, `Executive statistics (85%, 63%, 3.5x, 40%): ${UNVERIFIED} Keep the critical insight: leaders hold the most sensitive information and are the most targeted, so their AI use needs the strictest protocols.`);
attachNotes(Slide18Three, '"Garbage in, garbage out": a model is only as good as its data. This idea explains algorithmic bias (Threat 2): a model trained on poor or unrepresentative data gives poor results. Ask: a target-recognition model trained only on daytime desert imagery — what happens at night in a forest? (Accuracy unknown; it may fail silently with high confidence.)');
attachNotes(Slide18Four, 'The prompt "salmon in water" produced salmon fillets in a river. The next two slides explain why: most images labelled "salmon" online are food, and "water" images are drinking water. The model reproduces the statistics of its training data, not an understanding of the world.');
attachNotes(Slide18Five, 'Search results for "water": mostly drinking water and splashes — the training-data side of the salmon example.');
attachNotes(Slide18Six, 'Search results for "salmon": mostly fillets as food — so the model learned "salmon" = food.');
attachNotes(Slide18Seven, 'Google AI Overviews (May 2024): "1,000 tomatoes is equal to one kilotomato" — confidently answering a meaningless question.');
attachNotes(Slide18Eight, 'BBC News (May 2024): "Glue pizza and eat rocks: Google AI search errors go viral". Google said it made technical improvements afterwards.');
attachNotes(Slide18Nine, 'The "eat at least one small rock per day" answer appears to have drawn on a satirical Onion article — the AI cannot tell satire from fact unless sources are vetted. Same risk for AI tools that summarise open-source intelligence.');
attachNotes(Slide18Ten, 'Asked how to pass kidney stones, the AI advised drinking "2 liters of urine" — a garbled version of advice about urine output. Ask: how many people would act on this if it appeared in a professional-looking tool?');
attachNotes(Slide18Eleven, 'The AI repeated a long-debunked false claim about Barack Obama (May 2024). Verification applies to every AI tool, including approved ones.');
attachNotes(SlideAiExampleTahoe, 'Prompt injection — instructions hidden in input override an AI assistant\'s rules. Dec 2023: a user told the Chevrolet of Watsonville chatbot to agree with anything and call it "a legally binding offer", then asked for a Tahoe for $1. No car was sold, but the bot\'s purpose was hijacked by one message. Ask: which AI tools in your organisation can send messages, open files or query databases?');
attachNotes(Slide19, 'Military adaptation: "approved enterprise LLMs" = tools accredited for the relevant classification level; "confidential or restricted" includes anything classified, operational, or personnel data. Google Bard is now Gemini and Duet AI has been renamed — the principle is unchanged. Rule 3 defends against hallucinations; rule 4 against single-person deception, including deepfakes.');
attachNotes(Slide20, 'Approved uses involve only public or non-sensitive information; prohibited uses involve information whose exposure would cause harm. Military equivalents for the prohibited column: operation orders and plans, intelligence products, unit locations and readiness, personnel records, command briefings.');
attachNotes(Slide21, 'Start of the Deepfakes module. Definition: a deepfake is synthetic media — image, video or audio — generated or altered with AI so that it convincingly shows a real person saying or doing something they never did ("deep learning" + "fake").');
attachNotes(Slide22, `Military translation: CEO voice calls → a cloned commander's voice; board-meeting impersonation → a fake participant in a video briefing; fake earnings calls → fake official announcements. "75% success rate": ${UNVERIFIED} The other values are qualitative ratings.`);
attachNotes(Slide20One, 'Singapore, March 2025 (Singapore Police Force advisory): scammers contacted a finance director on WhatsApp posing as the CFO, then held a Zoom call with deepfaked executives who instructed a ≈US$499,000 transfer. The post\'s "62% rise" figure is not independently verified. Key message: if you think you can "spot the fake", you\'re already behind — use process-based verification.');
attachNotes(Slide23, 'Before playing, ask trainees to look for anything wrong; afterwards, ask how confident they were. Then show that detection by eye is unreliable (Identifying Manipulated Media slide): people spot AI-generated faces with only 48.2% accuracy (PNAS, 2022), and the best model in the 2020 Deepfake Detection Challenge reached only about 65% on unseen videos.');
attachNotes(Slide23One, 'Rule 01: verify by calling back on a number you already have, not the one in the message. Rule 02: a legitimate superior will accept a short delay for verification. Rule 03: no single person can complete a high-risk action. Additional practices (NSA/FBI/CISA, Sept 2023): pre-agreed challenge phrases, limiting public voice/video of key personnel, and rehearsing deepfake scenarios.');
attachNotes(Slide23_2, 'Trainer action before delivery: the phone number is a placeholder ("+251..............") and the website / alternative email appear to be example addresses ("security.gov") — replace them with verified contacts.');
attachNotes(Slide24, 'Close by recalling the four takeaways: (1) AI and drones — AI senses, navigates and recommends, but humans decide and stay in control; (2) advantages of AI are real when data and validation are sound; (3) AI security — hallucinations, bias and data leakage mean every AI output must be verified and sensitive data never entered into public tools; (4) deepfakes — seeing and hearing is no longer proof: verify out-of-band before you act. Ask each trainee for one action they will take this week.');
