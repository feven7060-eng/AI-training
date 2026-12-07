'use client';

// Module 6 — Deepfakes and Information Warfare (new slides, inserted around the original deepfake slides)

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { defineSlide, Frame, Card, IconCircle, Label, Bullets, Source, Stagger, Rise, Photo, useStepAdvance, type Tone } from '../../components/ai/ui';

const deepfakeForms = [
  ['fa-right-left', 'Face swap', "One person's face placed onto another's body in video", 'A real video, with a different face.'],
  ['fa-comment-dots', 'Lip-sync & puppeteering', 'Real face, new words — mouth and head follow fake audio', 'The person is real. The words are not.'],
  ['fa-image', 'Fully synthetic images', 'Faces and scenes that never existed (fake profiles, fake events)', 'A profile photo of someone who was never there.'],
  ['fa-microphone', 'Voice cloning', "Speech in a real person's voice from a short sample", 'A call in a leader\'s voice, built from seconds of audio.'],
  ['fa-keyboard', 'Synthetic text personas', 'AI-written messages that sustain a fake identity', 'A conversation that keeps a fake person alive.'],
] as const;

export const M6Forms = defineSlide(
  'M6Forms',
  ({ isActive }) => {
    const pick = useStepAdvance(isActive, deepfakeForms.length);
    const chosen = deepfakeForms[pick];
    return (
      <Frame isActive={isActive} title="What Deepfakes Are: Five Forms of Synthetic Media" subtitle="Press next for the next form.">
        <div className="max-w-6xl mx-auto space-y-4">
          <div>
            <motion.div
              key={chosen[1]}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              className="rounded-2xl bg-purple-50 border border-purple-200 text-slate-800 p-6 flex items-center gap-5"
            >
              <motion.div
                className="w-16 h-16 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-3xl shrink-0"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <i className={`fas ${chosen[0]}`} aria-hidden="true"></i>
              </motion.div>
              <div>
                <div className="text-xs font-bold tracking-widest uppercase text-purple-700">Form {pick + 1} of 5</div>
                <div className="text-2xl md:text-3xl font-bold mt-1">{chosen[1]}</div>
                <p className="text-lg text-slate-700 mt-2">{chosen[2]}</p>
                <p className="text-emerald-700 font-semibold mt-2">{chosen[3]}</p>
              </div>
            </motion.div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {deepfakeForms.map(([ic, t], i) => {
              const on = pick === i;
              return (
                <div
                  key={t}
                  className={`rounded-xl border-2 px-3 py-3 ${on ? 'border-purple-700 bg-purple-50' : 'border-gray-200 bg-white opacity-70'}`}
                >
                  <i className={`fas ${ic} ${on ? 'text-purple-700' : 'text-slate-500'}`} aria-hidden="true"></i>
                  <div className={`font-bold text-sm mt-2 ${on ? 'text-purple-800' : 'text-slate-800'}`}>{t}</div>
                </div>
              );
            })}
          </div>
          <div className="rounded-xl bg-white border border-purple-200 p-4 text-base md:text-lg text-slate-800">
            <span className="font-bold text-purple-700">Deepfake</span> = “deep learning” + “fake”: AI-generated or AI-altered media that convincingly shows a real person saying or doing something they never said or did.
          </div>
        </div>
      </Frame>
    );
  },
  'Face swap replaces one person\'s face with another\'s in video. Lip-sync / puppeteering keeps the face but makes the mouth or head follow new audio or another actor. Fully synthetic images are faces or scenes that never existed — e.g. fake profile photos. Voice cloning generates speech in a specific person\'s voice from a sample. Synthetic text personas sustain a fake identity in conversation. Modern attacks combine several: fake profile photo, AI-written messages, then a cloned-voice call.'
);

function Node({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-lg px-3 py-2 text-center text-sm md:text-base shadow-sm ${className}`}>{children}</div>;
}

export const M6HowItWorks = defineSlide(
  'M6HowItWorks',
  ({ isActive }) => (
    <Frame isActive={isActive} title="How Deepfake Technology Works">
      <div className="max-w-7xl mx-auto space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-4">
          <Card>
            <Label>Generative adversarial network (GAN)</Label>
            <div className="flex flex-wrap items-center gap-2 mt-3">
              <Node className="bg-white border border-gray-200">Random noise</Node>
              <i className="fas fa-arrow-right text-slate-500" aria-hidden="true"></i>
              <Node className="bg-slate-900 text-white font-bold">GENERATOR<br /><span className="font-normal text-xs">creates fakes</span></Node>
              <i className="fas fa-arrow-right text-slate-500" aria-hidden="true"></i>
              <div className="flex flex-col gap-2">
                <Node className="bg-red-50 text-red-700">Fake image</Node>
                <Node className="bg-emerald-50 text-emerald-800">Real images</Node>
              </div>
              <i className="fas fa-arrow-right text-slate-500" aria-hidden="true"></i>
              <Node className="bg-emerald-800 text-white font-bold">DISCRIMINATOR<br /><span className="font-normal text-xs">real or fake?</span></Node>
            </div>
            <div className="mt-3 text-amber-700 italic text-sm md:text-base"><i className="fas fa-rotate-left mr-2" aria-hidden="true"></i>Feedback: both networks improve until the fakes pass as real.</div>
          </Card>
          <Card>
            <Label>Face-swap autoencoder</Label>
            <div className="flex flex-col items-stretch gap-1 mt-3">
              <Node className="bg-white border border-gray-200">Video of person A</Node>
              <i className="fas fa-arrow-down text-slate-400 text-center" aria-hidden="true"></i>
              <Node className="bg-slate-900 text-white">Shared encoder: expression & pose</Node>
              <i className="fas fa-arrow-down text-slate-400 text-center" aria-hidden="true"></i>
              <Node className="bg-emerald-800 text-white">Decoder trained on person B</Node>
              <div className="text-center font-bold text-red-600 mt-1">→ B&apos;s face, A&apos;s movements</div>
            </div>
          </Card>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card><div className="font-bold text-lg text-slate-800">Diffusion models</div><p className="text-gray-700">Start from noise and remove it step by step; generate images and video from a text prompt.</p></Card>
          <Card><div className="font-bold text-lg text-slate-800">Voice cloning</div><p className="text-gray-700">Short sample → “speaker embedding” (voice fingerprint) → text-to-speech in that voice.</p></Card>
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4"><div className="font-bold text-lg text-amber-800">Raw material</div><p className="text-gray-700">Public photos, interviews, speeches and social-media clips of the target.</p></div>
        </div>
      </div>
    </Frame>
  ),
  'Concept level only — no tool instructions. GAN (Goodfellow et al., 2014): a generator creates fakes from noise; a discriminator tries to tell fakes from real examples; each learns from the other until fakes are hard to distinguish (e.g. StyleGAN faces). Face-swap autoencoders: a shared encoder learns expression and pose; decoding person A\'s expressions with person B\'s decoder puts B\'s face on A\'s movements. Diffusion models (today\'s leading generators) learn to remove noise step by step from a text description. Voice cloning turns a short recording into a speaker embedding used by text-to-speech. Raw material is public media of the target — which is why senior leaders are most often impersonated.'
);

export const M6MediaTypes = defineSlide(
  'M6MediaTypes',
  ({ isActive }) => (
    <Frame isActive={isActive} title="AI-Generated Images, Video and Cloned Voices">
      <Stagger active={isActive} className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-7xl mx-auto">
        {[
          ['fa-image', 'Images', '48.2%', 'accuracy of people distinguishing real faces from AI faces — chance is 50%', 'Nightingale & Farid, PNAS (2022)', 'blue'],
          ['fa-video', 'Video', '≈US$25M', "transferred after a video call where every 'colleague' was a deepfake — Arup, Hong Kong, 2024", 'CNN; Hong Kong Police (Feb 2024)', 'red'],
          ['fa-microphone-lines', 'Cloned voice', '€220,000', 'sent by a UK energy CEO who believed he was speaking to his boss — 2019', 'Wall Street Journal (Aug 2019)', 'emerald'],
        ].map(([ic, h, stat, d, src, tone]) => (
          <Rise key={h}>
          <Card className="p-6 h-full">
            <div className="flex items-center gap-3">
              <IconCircle icon={ic} tone={tone as Tone} />
              <Label tone={tone as Tone}>{h}</Label>
            </div>
            <div className="text-4xl md:text-5xl font-bold text-slate-800 mt-4">{stat}</div>
            <p className="text-base md:text-lg text-gray-700 mt-2">{d}</p>
            <Source>{src}</Source>
          </Card>
          </Rise>
        ))}
      </Stagger>
    </Frame>
  ),
  'Images: Nightingale and Farid (PNAS, 2022) — participants distinguishing real from StyleGAN2 faces scored 48.2%, no better than chance, and rated synthetic faces slightly more trustworthy. Video: early 2024, an Arup employee in Hong Kong transferred about HK$200 million (≈US$25 million) after a video conference in which the "CFO" and other colleagues were all deepfakes (CNN and Hong Kong police, Feb 2024; Arup confirmed May 2024). Voice: in 2019 the CEO of a UK energy company transferred €220,000 after a call imitating his parent-company boss (WSJ, Aug 2019, citing insurer Euler Hermes).'
);

export const M6Timeline = defineSlide(
  'M6Timeline',
  ({ isActive }) => (
    <Frame isActive={isActive} title="Real-World Deepfake Incidents: A Timeline">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            ['2019', 'UK energy CEO', 'A cloned voice led to a €220,000 transfer.', '/case-voice-2019.jpg', 'A telephone left off the hook', false],
            ['Mar 2022', 'Zelensky “surrender”', 'A fake video on a hacked news site told soldiers to lay down arms.', '/case-news-2022.jpg', 'A news broadcast marked as not real', true],
            ['Feb 2024', 'Arup Hong Kong', 'A video call of deepfake colleagues led to about US$25 million sent.', '/case-videocall-2024.jpg', 'A video call with several people on screen', false],
          ].map(([y, t, d, src, alt, gov]) => (
            <div key={t} className={`overflow-hidden rounded-2xl border bg-white shadow-md border-t-8 ${gov ? 'border-t-red-600' : 'border-t-emerald-600'}`}>
              <Photo active={isActive} src={src as string} alt={alt as string} className="h-64 md:h-80 rounded-none shadow-none" />
              <div className="p-6">
                <div className="text-3xl font-bold text-blue-700">{y}</div>
                <div className="text-2xl font-bold text-slate-800 mt-1">{t}</div>
                <p className="text-xl text-gray-700 mt-3">{d}</p>
              </div>
            </div>
          ))}
        </div>
        <Source>Sources: Wall Street Journal (2019); Reuters/BBC (Mar 2022); CNN and Hong Kong Police (Feb 2024).</Source>
      </div>
    </Frame>
  ),
  '2019 — UK energy company: €220,000 after a cloned-voice call (WSJ). 2020 — UAE bank: US$35M after a cloned director\'s voice plus forged emails (Forbes, Oct 2021). 16 Mar 2022 — hackers placed a fake video of President Zelensky telling soldiers to lay down arms on the Ukraine 24 website; quickly debunked. 22 May 2023 — fake "explosion near the Pentagon" image; brief stock dip; officials confirmed no incident. Jan 2024 — New Hampshire robocalls with an AI-cloned Biden voice; FCC ruled AI voices in robocalls illegal (Feb 2024) and proposed a US$6M fine. Feb 2024 — Arup Hong Kong ≈US$25M. Mar 2025 — Singapore: ≈US$499,000 after a Zoom call with deepfaked executives (original slide follows). May–Jul 2025 — FBI PSA I-051525-PSA on AI voice messages impersonating senior U.S. officials; in July 2025 an impostor used AI voice messages posing as Secretary of State Rubio (State Department cable reported by the Washington Post).'
);

export const M6Implications = defineSlide(
  'M6Implications',
  ({ isActive }) => (
    <Frame isActive={isActive} title="Military Communications and National-Security Implications">
      <Stagger active={isActive} className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-7xl mx-auto">
        {[
          ['fa-bullhorn', 'Fake orders & instructions', 'Cloned voice of a commander on phone, radio or messaging apps', 'red'],
          ['fa-user-tie', 'Leader impersonation', 'Fake surrender or policy videos (Zelensky, March 2022)', 'red'],
          ['fa-landmark', 'Officials targeted', 'AI voice messages posing as senior officials (FBI PSA, May 2025)', 'blue'],
          ['fa-brain', 'Psychological operations', 'Synthetic footage of defeat, casualties or atrocities to break morale', 'blue'],
          ['fa-scale-balanced', 'The “liar’s dividend”', 'Real evidence dismissed as “just a deepfake” (Chesney & Citron, 2019)', 'emerald'],
          ['fa-user-secret', 'Recruitment & blackmail', 'Fake personas and fabricated compromising material targeting personnel', 'emerald'],
        ].map(([ic, t, d, tone]) => (
          <Rise key={t}>
            <Card className="flex gap-4 items-center h-full">
              <IconCircle icon={ic} tone={tone as Tone} size="lg" />
              <div><div className="font-bold text-lg md:text-xl text-slate-800">{t}</div><div className="text-base text-gray-700">{d}</div></div>
            </Card>
          </Rise>
        ))}
      </Stagger>
    </Frame>
  ),
  'Fake orders: a cloned commander\'s voice over phone, radio or messaging app. Leader impersonation: the March 2022 Zelensky video was a direct attempt to induce surrender. Officials targeted: FBI warned in May 2025 of AI voice messages impersonating senior U.S. officials to gain access to accounts. Psychological operations: synthetic footage to damage morale. Liar\'s dividend (Chesney & Citron, California Law Review, 2019): once deepfakes are common, genuine evidence can be dismissed as fake. Recruitment and blackmail via fake personas. Emphasise defence: authentication of orders is already a core military discipline; deepfakes make it more important.'
);

const identifyCues = [
  {
    title: 'Video',
    icon: 'fa-video',
    color: '#d32f2f',
    hook: 'Watch the face, not the story.',
    items: ['Unnatural blinking or gaze', 'Lips out of sync with speech', 'Blur or flicker at hairline and jaw', "Lighting and shadows that don't match", 'Glitches when turning the head'],
  },
  {
    title: 'Audio',
    icon: 'fa-volume-high',
    color: '#1565c0',
    hook: 'A voice that is too clean is a warning.',
    items: ['Flat or mismatched emotion', 'Odd pauses, breathing or pacing', 'Metallic or overly clean tone', 'Mispronounced names or terms', "Background that doesn't fit"],
  },
  {
    title: 'Images',
    icon: 'fa-image',
    color: '#6a1b9a',
    hook: 'Hands, text and shadows give it away.',
    items: ['Malformed hands, teeth, text', 'Mismatched earrings or glasses', 'Inconsistent reflections and shadows', 'Smudged or repeating backgrounds', 'Missing or stripped metadata'],
  },
  {
    title: 'Context',
    icon: 'fa-circle-exclamation',
    color: '#f57c00',
    hook: 'The request matters more than the pixels.',
    items: ['Urgency and pressure to act now', 'Request for secrecy', 'Unusual channel or number', 'Money, access or sensitive information', 'Bypassing normal procedure'],
  },
];

export const M6Identify = defineSlide(
  'M6Identify',
  ({ isActive }) => {
    const [open, setOpen] = useState<number | null>(null);
    useEffect(() => {
      if (!isActive) setOpen(null);
    }, [isActive]);

    return (
      <Frame isActive={isActive} title="Techniques for Identifying Manipulated Media" subtitle="Click a channel to open the cues.">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-4 items-start">
            <Photo active={isActive} src="/deepfake-check.jpg" alt="A video call examined under a magnifying glass for synthetic-media artifacts" className="h-36 lg:h-full min-h-36" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {identifyCues.map((cue, index) => {
                const on = open === index;
                return (
                  <motion.button
                    key={cue.title}
                    type="button"
                    onClick={() => setOpen(on ? null : index)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ delay: 0.08 * index, duration: 0.35 }}
                    className="relative overflow-hidden text-left rounded-xl border-2 border-gray-200 p-4 pl-6 bg-white hover:shadow-md transition-shadow"
                    style={{
                      backgroundColor: on ? `${cue.color}0d` : '#ffffff',
                      boxShadow: on ? `inset 0 0 0 2px ${cue.color}` : undefined,
                    }}
                  >
                    <span aria-hidden="true" className="absolute inset-y-0 left-0 w-2" style={{ backgroundColor: cue.color }} />
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${cue.color}18` }}>
                        <i className={`fas ${cue.icon} text-xl`} style={{ color: cue.color }} aria-hidden="true"></i>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-lg font-bold" style={{ color: cue.color }}>{cue.title}</div>
                          <i className={`fas fa-chevron-down text-gray-400 transition-transform ${on ? 'rotate-180' : ''}`} aria-hidden="true"></i>
                        </div>
                        <p className="text-gray-700 text-sm md:text-base">{cue.hook}</p>
                      </div>
                    </div>
                    {on && (
                      <ul className="mt-3 pt-3 border-t border-gray-200 space-y-1.5">
                        {cue.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm md:text-base text-gray-800">
                            <i className="fas fa-bolt text-xs mt-1.5" style={{ color: cue.color }} aria-hidden="true"></i>
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
          <div className="rounded-xl bg-red-600 text-white p-4 font-bold text-base md:text-lg">
            Warning: visual and audio cues are disappearing as tools improve. Not finding a flaw does NOT mean the media is genuine — verify through process.
          </div>
        </div>
      </Frame>
    );
  },
  'These cues help, but generation quality improves every few months, so absence of visible flaws proves nothing. The most reliable cue is context — urgency, secrecy, an unusual channel, and a request for money, access or information. Practical tip for live calls: ask the person to turn their head fully sideways or pass a hand across their face, or ask a question only the real person would know.'
);


