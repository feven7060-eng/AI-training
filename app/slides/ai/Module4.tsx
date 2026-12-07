'use client';

// Module 4 — AI Security: new slides inserted around the original AI-security section

import { defineSlide, Frame, ThreatSlide, Card, IconCircle, Label, Stagger, Rise, Photo, type ThreatData } from '../../components/ai/ui';

export const M4AttackSurface = defineSlide(
  'M4AttackSurface',
  ({ isActive }) => (
    <Frame isActive={isActive} title="The AI Attack Surface: Threats Across the Lifecycle">
      <div className="max-w-7xl mx-auto">
        <Stagger active={isActive} className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            ['Data', 'collect · label', ['Bias', 'Data poisoning']],
            ['Build & train', 'models · libraries', ['Model manipulation', 'Supply chain']],
            ['Deploy', 'servers · APIs', ['System vulnerabilities', 'Model theft']],
            ['Use', 'prompts · sensor input', ['Adversarial attacks', 'Prompt injection', 'Data leakage']],
            ['Output', 'answers · actions', ['Hallucinations', 'Misinformation']],
          ].map(([t, d, threats], i) => (
            <Rise key={t as string}>
              <div className={`${i % 2 ? 'bg-slate-700' : 'bg-slate-900'} text-white rounded-lg p-3 text-center relative`}>
                <div className="font-bold text-lg">{t}</div>
                <div className="text-xs md:text-sm text-slate-300">{d}</div>
                {i < 4 && <i className="fas fa-caret-right absolute -right-3 top-1/2 -translate-y-1/2 text-slate-900 text-3xl hidden md:block z-10" aria-hidden="true"></i>}
              </div>
              <div className="space-y-2 mt-3">
                {(threats as string[]).map((th) => (
                  <div key={th} className="rounded-lg bg-red-50 border border-red-200 text-red-700 font-semibold text-sm md:text-base text-center py-2">{th}</div>
                ))}
              </div>
            </Rise>
          ))}
        </Stagger>
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 mt-5">
          <Label>Reference frameworks</Label>
          <p className="text-gray-800 mt-1">NIST AI 100-2 (Adversarial ML taxonomy) · MITRE ATLAS (adversary tactics against AI) · OWASP Top 10 for LLM Applications (2025) · NIST AI Risk Management Framework · ENISA Multilayer Framework for Good Cybersecurity Practices for AI</p>
        </div>
      </div>
    </Frame>
  ),
  'The lifecycle view used by NIST AI 100-2, MITRE ATLAS and OWASP: AI can be attacked at every stage, not only when used. Data — poisoning and bias. Build — malicious libraries, backdoored pre-trained models. Deploy — exposed servers and APIs, model theft. Use — adversarial inputs, prompt injection, data leakage. Output — hallucinations entering decisions. Hallucination, algorithmic bias and data leakage each get a detailed slide; prompt injection is shown through the original Chevrolet chatbot example.'
);

export const M4VerifiedCases = defineSlide(
  'M4VerifiedCases',
  ({ isActive }) => (
    <Frame isActive={isActive} title="Samsung Source-Code Leak" subtitle="A documented case of confidential material pasted into a public AI chat.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto items-center">
        <Photo active={isActive} src="/samsung-galaxy.jpg" alt="Samsung Galaxy phones beside a laptop showing source code and a chat" className="h-56 md:h-72" />
        <Card className="p-6">
          <IconCircle icon="fa-file-code" tone="emerald" />
          <div className="text-xs font-bold tracking-widest uppercase text-gray-500 mt-4">Confidential data exposure · 2023 · Bloomberg</div>
          <div className="text-2xl font-bold text-slate-800 mt-1">Samsung source-code leak</div>
          <p className="text-base md:text-lg text-gray-700 mt-3">Engineers pasted confidential source code and meeting notes into ChatGPT. Samsung then restricted generative-AI use (May 2023).</p>
        </Card>
      </div>
    </Frame>
  ),
  'Trainer caution: the original case-study cards (M&A data leak — Fortune 500 Tech 2023 $2.1B; Deepfake fraud — European Bank 2023 $35M; AI market manipulation — Investment Firm 2024 Stock −15%) could not be matched to any public record with the stated company, year and amount. Present them as illustrative scenarios and cite these documented incidents instead. The "$35M European bank" card is very likely the 2020 UAE bank voice-clone case. Also: the executive statistics (85%, 63%, 3.5x, 40%) on the Executive LLM Security slide could not be traced to a primary survey — present as indicative only.'
);

const threats: ThreatData[] = [
  {
    n: 1, title: 'AI Hallucinations', icon: 'fa-comment-slash',
    what: 'The model produces fluent, confident output that is false, fabricated, or not supported by any source.',
    hook: { value: '$5,000', label: 'sanction for six invented court cases' },
    how: ['LLMs predict likely next words — they do not look up facts', 'Gaps in training data are filled with plausible-sounding text', "No built-in 'I don't know': confidence ≠ correctness"],
    exTitle: 'Mata v. Avianca — U.S. federal court, 2023',
    ex: ['Lawyers filed a brief citing six court cases that ChatGPT had invented; the judge sanctioned them (US$5,000 fine)', 'Moffatt v. Air Canada (2024): airline held liable after its chatbot invented a refund policy'],
    src: 'Mata v. Avianca, No. 22-cv-1461 (S.D.N.Y., 22 Jun 2023); Moffatt v. Air Canada, 2024 BCCRT 149',
    cons: ['False intelligence summaries enter the decision chain', 'Fabricated references, data or technical specifications', 'Legal liability; loss of trust in genuine tools'],
    mit: ['Ground answers in vetted sources; require citations', 'Check every name, number and reference against the original', 'Human review before any operational use'],
  },
  {
    n: 2, title: 'Algorithmic Bias', icon: 'fa-scale-unbalanced',
    what: 'Systematic errors that make a model perform worse for certain groups, environments or conditions.',
    hook: { value: '34.7%', label: 'vs 0.8% error — Gender Shades, 2018' },
    how: ['Training data under-represents some people, terrain, weather or equipment', 'Historical labels carry past human bias', 'The model learns shortcuts that correlate with the target'],
    exTitle: 'Gender Shades — MIT Media Lab, 2018',
    ex: ['Commercial face-analysis systems misclassified darker-skinned women up to 34.7% of the time vs. 0.8% for lighter-skinned men', 'NIST (2019) found demographic differentials in most of 189 face-recognition algorithms tested'],
    src: 'Buolamwini & Gebru, PMLR 81 (2018); NIST IR 8280 (Dec 2019)',
    cons: ['Misidentification of people or objects', 'A model trained in one theatre fails in another (desert vs. forest, day vs. night)', 'Unequal or unlawful outcomes; loss of legitimacy'],
    mit: ['Representative data from the real operating environment', 'Test accuracy per subgroup and condition, not just overall', 'Document data & limits (model cards); monitor in use'],
  },
  {
    n: 3, title: 'Data Privacy and Leakage', icon: 'fa-user-lock',
    what: 'Sensitive information escaping through AI — what users type in, what models memorise, and what platforms store.',
    hook: { value: '2023', label: 'Samsung source code pasted into ChatGPT' },
    how: ['Personnel paste sensitive text into public AI services', 'Models can memorise and repeat training data', 'Platform bugs, logs, plug-ins and third-party retention'],
    exTitle: 'Samsung source-code leak, 2023',
    ex: ['Engineers pasted proprietary source code and meeting notes into ChatGPT; Samsung restricted generative-AI use (May 2023)', "OpenAI (Mar 2023): a software bug showed some users other users' chat titles and partial payment details"],
    src: "Bloomberg (2 May 2023); OpenAI, 'March 20 ChatGPT outage' (24 Mar 2023)",
    cons: ['OPSEC breach: locations, plans, personnel data exposed', "Aggregated 'harmless' data reveals sensitive patterns", 'Legal, diplomatic and reputational damage'],
    mit: ['Use only approved, accredited or on-premise AI', 'Classify data before input — never classified/restricted', 'DLP controls, retention off, audit logs, OPSEC training'],
  },
];

const threatNotes = [
  'A hallucination is output that sounds authoritative but is wrong or invented. An LLM produces the most statistically likely continuation of text; it has no database of verified facts and no reliable uncertainty signal. Mata v. Avianca (S.D.N.Y., 2023): attorneys submitted six non-existent ChatGPT-generated cases; when questioned they asked ChatGPT whether the cases were real and it said yes; $5,000 sanction. Moffatt v. Air Canada (BC Civil Resolution Tribunal, Feb 2024): the airline argued its chatbot was responsible for its own words — rejected. Military relevance: AI summaries or translations can contain invented details that look exactly like real ones. The following original slides show real hallucination examples.',
  'Bias is not only about people: a vehicle-detection model trained mostly on clear daytime images from one region will do worse at night, in snow or in different terrain — silently. Gender Shades (Buolamwini & Gebru, 2018): error rates up to 34.7% for darker-skinned women vs at most 0.8% for lighter-skinned men. NIST FRVT Part 3 (NIST IR 8280, Dec 2019) tested 189 algorithms and found demographic differences in false-positive rates for most. Reuters (Oct 2018): Amazon abandoned an experimental recruiting AI that learned to downgrade CVs containing the word "women\'s". The original "Model Bias and Discrimination" card is on the LLM Security slide.',
  'The threat trainees are most likely to cause themselves: anything typed into a public AI service leaves your control. Samsung (spring 2023) — engineers pasted source code and meeting notes into ChatGPT; Samsung banned generative AI on company devices (Bloomberg, 2 May 2023). OpenAI, 20 Mar 2023 — a library bug showed some users others\' chat titles; payment info of ~1.2% of ChatGPT Plus subscribers active in a 9-hour window may have been visible. Carlini et al. (USENIX Security 2021) showed LLMs can reproduce memorised training data. Links to the original "Confidential Data Exposure" risk and the "Data Classification Before Input" rule.',
];

export const [M4Threat1, M4Threat2, M4Threat3] = threats.map((d, i) =>
  defineSlide(`M4Threat${d.n}`, ({ isActive }) => <ThreatSlide isActive={isActive} d={d} />, threatNotes[i])
);






