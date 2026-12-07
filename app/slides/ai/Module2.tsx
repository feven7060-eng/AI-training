'use client';

// Module 2 — AI and Drone Technology (new slides)

import { defineSlide, Frame, DividerSlide, Card, IconCircle, Label, Badge, Bullets, Source, Stagger, Rise, Photo, TONES, type Tone } from '../../components/ai/ui';

export const M2Divider = defineSlide(
  'M2Divider',
  ({ isActive }) => (
    <DividerSlide
      isActive={isActive}
      title="AI and Drone Technology"
      subtitle="How AI senses, navigates and supports decisions in uncrewed aerial systems — and why humans must stay in control."
      icon="fa-helicopter"
    />
  ),
  'This module stays at the level of technology, security and responsible use — not operational tactics or weaponisation. Terms: UAV = uncrewed aerial vehicle; UAS = uncrewed aircraft system (aircraft + ground station + datalink); GCS = ground control station; ISR = intelligence, surveillance and reconnaissance.'
);

function Box({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm md:text-base text-center shadow-sm ${className}`}>{children}</div>;
}

export const M2Architecture = defineSlide(
  'M2Architecture',
  ({ isActive }) => (
    <Frame isActive={isActive} title="Architecture: How AI Fits Inside a Drone System">
      <div className="max-w-7xl mx-auto">
        <Photo active={isActive} src="/drone-system.jpg" alt="Unarmed quadcopter linked to a ground-station laptop" className="h-24 md:h-28 mb-3" />
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1.6fr_auto_1.2fr] gap-3 items-center">
          <div className="rounded-xl bg-blue-50 p-3 space-y-2">
            <Label tone="blue">Sense</Label>
            {['EO / IR cameras', 'LiDAR / radar', 'GNSS receiver', 'IMU (motion sensors)', 'RF / comms sensors'].map((t) => <Box key={t}>{t}</Box>)}
          </div>
          <i className="fas fa-arrow-right text-2xl text-slate-500 hidden md:block" aria-hidden="true"></i>
          <div className="rounded-xl bg-emerald-50 p-3 space-y-2">
            <Label>Think — onboard AI (edge computer)</Label>
            {[
              ['Perception', 'computer vision: detect · classify · track'],
              ['Sensor fusion & localisation', 'combine sensors → position & map'],
              ['Planning & decision support', 'route, avoid obstacles, recommend'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-lg bg-white border border-emerald-200 px-3 py-2">
                <div className="font-bold text-emerald-800">{t}</div>
                <div className="text-sm text-gray-600">{d}</div>
              </div>
            ))}
          </div>
          <i className="fas fa-arrow-right text-2xl text-slate-500 hidden md:block" aria-hidden="true"></i>
          <div className="rounded-xl bg-blue-50 p-3 space-y-2">
            <Label tone="blue">Act</Label>
            <Box className="font-bold text-blue-800">Flight controller (autopilot)</Box>
            <Box>Motors & control surfaces</Box>
            <Box>Payload (sensor / cargo)</Box>
          </div>
        </div>
        <div className="flex items-center justify-center gap-2 my-2 text-amber-700 font-semibold">
          <i className="fas fa-arrows-up-down" aria-hidden="true"></i> Encrypted datalink
        </div>
        <div className="rounded-xl bg-slate-900 text-white p-4 flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
          <div className="font-bold tracking-wider uppercase text-sm md:text-base shrink-0"><i className="fas fa-user-tie mr-2 text-emerald-300" aria-hidden="true"></i>Ground control station · human operator</div>
          <div className="text-slate-200">Sets mission · monitors AI output · approves critical actions · can override or abort at any time</div>
        </div>
      </div>
    </Frame>
  ),
  'Explain the sense → think → act chain. SENSE: cameras (electro-optical and infrared), LiDAR or radar, GNSS (satellite positioning such as GPS), IMU (accelerometers and gyroscopes), radio sensors. THINK: an onboard edge computer runs perception (computer vision), sensor fusion and localisation, and planning / decision support. ACT: the flight controller turns decisions into motor commands. The datalink connects the aircraft to the ground control station where the human operator supervises, approves and can override. Every box and arrow is also an attack surface — see the security challenges slide.'
);

export const M2Vision = defineSlide(
  'M2Vision',
  ({ isActive }) => (
    <Frame isActive={isActive} title="Computer Vision and Image Recognition">
      <div className="max-w-7xl mx-auto space-y-4">
        <div className="flex flex-wrap md:flex-nowrap items-center gap-2">
          {[
            ['Camera frame', 'EO / IR video'],
            ['Pre-process', 'resize, stabilise, enhance'],
            ['Neural network', 'extracts features'],
            ['Detect & classify', "'vehicle' · score 0.92"],
            ['Track', 'same object across frames'],
            ['Operator', 'reviews & decides'],
          ].map(([t, d], i, arr) => (
            <div key={t} className="flex items-center gap-2 flex-1 min-w-[140px]">
              <div className={`flex-1 rounded-lg p-3 text-center shadow-sm border ${i === 5 ? 'bg-slate-900 text-white border-slate-900' : i === 2 ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-gray-200'}`}>
                <div className="font-bold text-sm md:text-base">{t}</div>
                <div className={`text-xs md:text-sm ${i === 5 ? 'text-slate-300' : 'text-gray-500'}`}>{d}</div>
              </div>
              {i < arr.length - 1 && <i className="fas fa-chevron-right text-slate-400" aria-hidden="true"></i>}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1.4fr] gap-4 items-stretch">
          <Photo active={isActive} src="/vision-detection.jpg" alt="Aerial view of vehicles outlined by detection boxes" className="h-full min-h-40" />
          <Stagger active={isActive} className="grid grid-cols-2 gap-4">
            {[
              ['fa-tags', 'Classification', "What is in the image? ('truck')"],
              ['fa-vector-square', 'Detection', 'What and where? (boxes around each object)'],
              ['fa-route', 'Tracking', 'Follow the same object over time'],
              ['fa-layer-group', 'Segmentation', 'Label every pixel (road, water, building)'],
            ].map(([ic, t, d]) => (
              <Rise key={t}>
                <Card className="flex gap-3 items-start h-full">
                  <IconCircle icon={ic} tone="blue" size="sm" />
                  <div>
                    <div className="font-bold text-slate-800">{t}</div>
                    <div className="text-sm md:text-base text-gray-600">{d}</div>
                  </div>
                </Card>
              </Rise>
            ))}
          </Stagger>
        </div>
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex gap-4 items-start">
          <IconCircle icon="fa-exclamation" tone="amber" />
          <div>
            <div className="font-bold text-amber-800 text-lg">Confidence is not certainty</div>
            <p className="text-gray-800">A score of 0.92 is the model&apos;s internal estimate. It can be high on unfamiliar scenes, poor weather, decoys or manipulated images. Treat it as a cue for a human analyst, not as identification.</p>
          </div>
        </div>
        <Source>Example: U.S. DoD Project Maven (Algorithmic Warfare Cross-Functional Team), established April 2017 to apply computer vision to drone full-motion video.</Source>
      </div>
    </Frame>
  ),
  'Define the four vision tasks: classification, detection, tracking and segmentation. A convolutional neural network learns visual features automatically: edges → shapes → objects. Critical point — "0.92 vehicle" does NOT mean a 92% chance it is a vehicle in the real world; it is an internal score that can be high on unseen or manipulated inputs. Real-world use: in April 2017 the U.S. DoD created Project Maven to apply computer vision to drone full-motion video so analysts could focus on the most relevant footage.'
);

export const M2Navigation = defineSlide(
  'M2Navigation',
  ({ isActive }) => (
    <Frame isActive={isActive} title="How a Drone Knows Where It Is" subtitle="Three clues. None of them is perfect alone.">
      <div className="max-w-6xl mx-auto space-y-4">
        <Stagger active={isActive} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            ['fa-satellite', 'Satellites (GPS)', 'Tells the drone its position. Accurate — until the signal is blocked or faked.'],
            ['fa-gauge-high', 'Motion sensors', 'Feels its own movement, like a phone in a pocket. Always on, but the error grows over time.'],
            ['fa-camera', 'The camera', 'Compares one picture with the next to see how it moved. Works without GPS. A confusing or fake scene can mislead it.'],
          ].map(([ic, t, d]) => (
            <Rise key={t}>
              <Card className="h-full p-5">
                <IconCircle icon={ic} tone="blue" />
                <div className="font-bold text-lg text-slate-800 mt-3">{t}</div>
                <p className="text-base text-gray-700 mt-2">{d}</p>
              </Card>
            </Rise>
          ))}
        </Stagger>
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 text-base md:text-lg text-emerald-950">
          <span className="font-bold">Put them together. </span>
          The drone trusts the clue that the other two agree with. If one disagrees, a person should check before acting on it.
        </div>
      </div>
    </Frame>
  ),
  'Plain version of sensor fusion. GPS (GNSS) is accurate but can be jammed or spoofed. The IMU (motion sensors) needs no outside signal but drifts. The camera estimates movement by comparing successive pictures (visual odometry) and can be fooled. The practical rule for the room: use all three, and do not trust a clue the others contradict. Technical names if asked: SLAM builds a map while locating the drone in it; GNSS-denied means satellite navigation is unavailable.'
);

export const M2Autonomy = defineSlide(
  'M2Autonomy',
  ({ isActive }) => (
    <Frame isActive={isActive} title="Autonomous and Semi-Autonomous Systems">
      <div className="max-w-7xl mx-auto space-y-4">
        <div className="flex rounded-lg overflow-hidden text-white text-xs md:text-sm font-bold text-center">
          {['Remotely piloted', 'Automated functions', 'Semi-autonomous', 'Supervised autonomy', 'Full autonomy'].map((t, i) => (
            <div key={t} className={`flex-1 py-3 ${['bg-emerald-500', 'bg-emerald-700', 'bg-emerald-900', 'bg-slate-700', 'bg-slate-900'][i]}`}>{t}</div>
          ))}
        </div>
        <div className="flex justify-between text-xs md:text-sm italic text-gray-500">
          <span>← more human control</span>
          <span>more machine independence →</span>
        </div>
        <Stagger active={isActive} className="grid grid-cols-1 md:grid-cols-3 gap-4" delay={0.2}>
          {[
            ['Human-in-the-loop', 'System recommends — human decides', ['Every critical action needs human approval', 'Example: vision flags a vehicle; analyst confirms identity'], 'emerald'],
            ['Human-on-the-loop', 'System acts — human supervises', ['Human monitors and can intervene or abort', 'Example: autonomous route-following with operator watch'], 'amber'],
            ['Human-out-of-the-loop', 'System acts alone', ['No real-time human control after activation', 'Most contested legally and ethically'], 'red'],
          ].map(([h, s, items, tone]) => (
            <Rise key={h as string}>
              <Card className="p-0 overflow-hidden h-full">
                <div className={`${TONES[tone as Tone].solid} text-white px-4 py-2 font-bold uppercase tracking-wider text-sm`}>{h}</div>
                <div className="p-4">
                  <div className="font-bold text-slate-800 text-lg mb-2">{s}</div>
                  <Bullets items={items as string[]} className="text-gray-700" />
                </div>
              </Card>
            </Rise>
          ))}
        </Stagger>
        <Source>Definitions: U.S. DoD Directive 3000.09, Autonomy in Weapon Systems (25 Jan 2023) — requires &quot;appropriate levels of human judgment over the use of force&quot;.</Source>
      </div>
    </Frame>
  ),
  'Autonomy is a spectrum. Most current systems automate some functions (take-off, waypoint navigation, return-home) while humans make the critical decisions. Human-in-the-loop: system recommends, human approves. Human-on-the-loop: system acts, human supervises and can intervene. Human-out-of-the-loop: system selects and acts without real-time human input. DoD Directive 3000.09 (25 Jan 2023) defines semi-autonomous systems as engaging only targets selected by a human operator, and autonomous systems as able to select and engage targets without further human intervention.'
);

function AppGroup({
  isActive,
  title,
  image,
  alt,
  items,
  foot,
}: {
  isActive: boolean;
  title: string;
  image: string;
  alt: string;
  items: string[][];
  foot: string;
}) {
  return (
    <Frame isActive={isActive} title={title}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto items-center">
        <Photo active={isActive} src={image} alt={alt} className="h-56 md:h-80" />
        <div className="space-y-3">
          {items.map(([ic, t, d]) => (
            <Card key={t} className="flex gap-3 items-start">
              <IconCircle icon={ic} tone="emerald" size="sm" />
              <div>
                <div className="font-bold text-slate-800">{t}</div>
                <div className="text-sm md:text-base text-gray-600">{d}</div>
              </div>
            </Card>
          ))}
          <p className="text-sm text-emerald-800"><span className="font-bold">On record: </span>{foot}</p>
        </div>
      </div>
    </Frame>
  );
}

export const M2AppsWatch = defineSlide(
  'M2AppsWatch',
  ({ isActive }) => (
    <AppGroup
      isActive={isActive}
      title="Drones That Watch"
      image="/drone-watch.jpg"
      alt="A camera drone flying over green hills"
      items={[
        ['fa-satellite', 'ISR & imagery analysis', 'Flag objects and changes in video and pictures'],
        ['fa-map-location-dot', 'Mapping & terrain', 'Build maps and judge routes and ground'],
        ['fa-border-all', 'Perimeter monitoring', 'Keep watch and alert when something changes'],
      ]}
      foot="Project Maven (2017) used computer vision on drone video."
    />
  ),
  'Watching uses. Project Maven (2017): computer vision so analysts focus on the relevant drone video. Keep this at capability level, not tactics.'
);

export const M2AppsHelp = defineSlide(
  'M2AppsHelp',
  ({ isActive }) => (
    <AppGroup
      isActive={isActive}
      title="Drones That Help"
      image="/drone-help.jpg"
      alt="A drone carrying a medical supply box"
      items={[
        ['fa-kit-medical', 'Search & rescue / medical', 'Find people and carry medical supplies'],
        ['fa-boxes-stacked', 'Logistics & resupply', 'Deliver cargo to places that are hard to reach'],
      ]}
      foot="Zipline has delivered blood and medical supplies by drone in Rwanda since 2016."
    />
  ),
  'Helping uses. Zipline has delivered blood and medical supplies by autonomous drone in Rwanda since 2016. Military resupply is the same idea: move cargo without a pilot on board.'
);

export const M2AppsTrain = defineSlide(
  'M2AppsTrain',
  ({ isActive }) => (
    <AppGroup
      isActive={isActive}
      title="Drones That Keep Working"
      image="/drone-train.jpg"
      alt="A person training with aircraft routes on large screens"
      items={[
        ['fa-tower-broadcast', 'Counter-drone detection', 'Recognise other drones by sight and radio signals'],
        ['fa-compass', 'Resilient navigation', 'Keep flying when satellite navigation or the link is poor'],
        ['fa-chess', 'Training & simulation', 'Practice against AI opponents and synthetic scenarios'],
      ]}
      foot="DARPA AlphaDogfight Trials (2020): an AI agent beat an F-16 pilot in a simulator."
    />
  ),
  'Staying effective and practising. AlphaDogfight Trials (Aug 2020): an AI agent defeated an experienced F-16 pilot in a simulated dogfight. DARPA ACE later flew AI agents in the X-62A VISTA (2023), with safety pilots on board. Mention OFFSET swarm research only if asked.'
);

export const M2Challenges = defineSlide(
  'M2Challenges',
  ({ isActive }) => (
    <Frame isActive={isActive} title="Security and Reliability Challenges of AI-Powered Drones">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-4 items-center">
          <div className="space-y-3">
            {[
              ['GNSS jamming & spoofing', 'False satellite signals mislead navigation (UT Austin demo, 2012)'],
              ['Datalink jamming & hijacking', 'Weak links can be cut or taken over (SkyJack, 2013)'],
              ['Adversarial patterns & decoys', 'Printed patches can hide objects from detectors (Thys et al., 2019)'],
            ].map(([t, d], i) => (
              <Card key={t} className="flex gap-3 items-start py-3">
                <Badge tone="red">{i + 1}</Badge>
                <div><div className="font-bold text-slate-800">{t}</div><div className="text-sm md:text-base text-gray-600">{d}</div></div>
              </Card>
            ))}
          </div>
          <div className="flex flex-col items-center px-4">
            <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden shadow-md ring-4 ring-slate-900">
              <Photo active={isActive} src="/drone-system.jpg" alt="Quadcopter in flight" className="h-full rounded-none shadow-none" />
            </div>
            <div className="font-bold text-slate-800 mt-2">AI-enabled UAS</div>
          </div>
          <div className="space-y-3">
            {[
              ['Distribution shift', 'New terrain, weather or night → silent accuracy loss'],
              ['Supply-chain compromise', 'Untrusted parts, firmware or pre-trained models'],
              ['Ground-station compromise', 'Malware in GCS computers (Creech AFB, 2011)'],
            ].map(([t, d], i) => (
              <Card key={t} className="flex gap-3 items-start py-3">
                <Badge tone="red">{i + 4}</Badge>
                <div><div className="font-bold text-slate-800">{t}</div><div className="text-sm md:text-base text-gray-600">{d}</div></div>
              </Card>
            ))}
          </div>
        </div>
        <Source>Sources: Humphreys, U.S. House testimony (Jul 2012); Kamkar, SkyJack (2013); Thys et al., CVPR Workshops (2019); Wired, &quot;Computer Virus Hits U.S. Drone Fleet&quot; (Oct 2011).</Source>
      </div>
    </Frame>
  ),
  '1) GNSS spoofing: in June 2012 a University of Texas at Austin team led by Todd Humphreys took control of a small drone’s navigation by spoofing GPS, in a test arranged with DHS (House testimony, 18 July 2012). 2) SkyJack (Samy Kamkar, 2013) showed consumer drones with weak Wi-Fi links could be taken over. 3) Thys et al. (2019) printed patches that hid people from a person detector. 4) Models trained in one environment may fail silently in another. 5) Components, firmware and pre-trained models from untrusted sources. 6) In 2011 a keylogger-type virus infected Predator/Reaper ground control station computers at Creech AFB (Wired, Oct 2011) — aircraft unaffected, but the ground segment is part of the attack surface.'
);



