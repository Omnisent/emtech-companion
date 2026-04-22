import { useState, useEffect } from "react";

// ── SMU BRAND COLORS (Official – smu.edu/brand/color-palette) ───────────────
const SMU = {
  blue:        "#354CA1",
  red:         "#CC0035",
  yellow:      "#F9C80E",
  teal:        "#59C3C3",
  salmon:      "#FF1053",
  black:       "#262626",
  bg:          "#F7F8FC",
  surface:     "#FFFFFF",
  border:      "#E2E6F0",
  borderStrong:"#C8D0E8",
  textPrimary: "#1A2340",
  textSecondary:"#4A5578",
  textMuted:   "#8C95B0",
  blueLight:   "#EEF1FA",
  blueMid:     "#C5CDED",
};

// ── NOTE FIELDS ──────────────────────────────────────────────────────────────
const NOTE_FIELDS = [
  {
    id: "bigIdea",
    icon: "💡",
    label: "Big Idea",
    placeholder: "The one sentence that changes how you think about this topic...",
    color: SMU.blue,
  },
  {
    id: "coxApplication",
    icon: "🏫",
    label: "Cox Application",
    placeholder: "What could we actually try at Cox or with faculty?",
    color: SMU.teal,
  },
  {
    id: "watchOut",
    icon: "⚠️",
    label: "Watch Out",
    placeholder: "Risk, hype, or disruption worth flagging to leadership...",
    color: "#E89A00",
  },
  {
    id: "quoteToShare",
    icon: "📢",
    label: "Quote to Share",
    placeholder: "Something worth repeating to a dean or faculty member...",
    color: SMU.red,
  },
];

// ── AGENDA DATA ──────────────────────────────────────────────────────────────
const AGENDA = {
  "Apr 21": [
    {
      time: "2:00 PM", title: "Registration Opens", type: "logistics",
      speakers: [], description: "Check in and collect your badge."
    },
    {
      time: "2:30 PM", title: "AI Leadership Roundtables", type: "workshop",
      speakers: [
        { name: "Mat Honan", role: "Editor in Chief, MIT Technology Review", insight: "Honan has reshaped MIT Tech Review's editorial voice around AI accountability — he's likely to push speakers on overpromising." },
        { name: "Brian Bryson", role: "Principal Technology Analyst, MIT Technology Review", insight: "Deep enterprise analyst. Watch for him to surface the delta between what vendors claim and what actually deploys." }
      ],
      description: "Small-group roundtable discussions on key AI priorities. A readout guides on-stage interviews. In-person only."
    },
    {
      time: "2:30 PM", title: "MIT Designs the Future", type: "research",
      speakers: [
        { name: "Jenna Fizel", role: "Managing Director, Emerging Technology, IDEO", insight: "Fizel bridges research and human-centered design — expect provocative frames on what AI 'wants' vs. what people need." },
        { name: "Ted Hu", role: "Senior Manager of Licensing, MIT Technology Review", insight: "Focused on commercializing MIT research — good person to ask about what's near the market vs. still lab-stage." }
      ],
      description: "MIT Media Lab researchers share emerging work at the intersections of art, science, engineering, and design. Hosted by IDEO."
    },
    {
      time: "4:00 PM", title: "Welcome Remarks", type: "keynote",
      speakers: [{ name: "Mat Honan", role: "Editor in Chief, MIT Technology Review", insight: "Sets the tone for the entire conference. His framing of 'The Great Integration' will signal what MIT TR thinks is the real story in AI right now." }],
      description: "Opening remarks framing the conference theme: The Great Integration."
    },
    {
      time: "4:10 PM", title: "From Pilots to Production", type: "keynote",
      speakers: [{ name: "Donna Morris", role: "EVP, Chief People Officer, Walmart Inc.", insight: "Morris leads AI workforce strategy at Walmart's scale — 1.6M US employees. Her perspective on reskilling vs. replacing is rare and grounded in reality, not theory." }],
      description: "How leading organizations break out of pilot purgatory and scale AI across global operations."
    },
    {
      time: "4:35 PM", title: "10 Things That Matter in AI Right Now", type: "keynote",
      speakers: [
        { name: "Amy Nordrum", role: "Executive Editor, MIT Technology Review", insight: "Nordrum's beat is the translation layer between frontier research and business reality. Her list will likely include things most leaders haven't heard of yet." },
        { name: "Niall Firth", role: "Executive Editor, Newsroom, MIT Technology Review", insight: "Firth covers AI's societal implications. Expect at least one item on his list to be uncomfortable." }
      ],
      description: "MIT TR's world-leading AI team presents 10 key technologies, trends, and movements you need to know in 2026."
    },
    {
      time: "5:10 PM", title: "The Rise of the AI Platform", type: "keynote",
      speakers: [{ name: "Sulman Choudhry", role: "Head of Engineering, ChatGPT, OpenAI", insight: "Choudhry oversees how ChatGPT actually gets built and shipped. He'll speak to platform architecture from the inside — this is rare access to how OpenAI thinks about AI as infrastructure." }],
      description: "The next generation of AI as platform: models, applications, and human workflows converging."
    },
    {
      time: "5:35 PM", title: "Hallucinations, Hype, and the Realities of AI", type: "keynote",
      speakers: [{ name: "Daniel Huttenlocher", role: "Dean, Schwarzman College of Computing, MIT", insight: "Huttenlocher is one of the most credible voices on AI's real limits — and he's not a vendor. His willingness to name what doesn't work is unusually valuable at a conference like this." }],
      description: "Examining the gap between AI's perceived intelligence and its actual reliability, autonomy, and reasoning."
    },
  ],
  "Apr 22": [
    {
      time: "7:45 AM", title: "MIT Campus Tour", type: "networking",
      speakers: [],
      description: "Discover MIT's storied legacy and its mission to advance knowledge in science and technology. Tour highlights iconic buildings, pioneering labs, and milestones that shaped the Institute's impact. Walk through corridors where innovation happens. In-person only."
    },
    {
      time: "9:15 AM", title: "How to Build an Agentic Workforce", type: "keynote",
      speakers: [{ name: "Kellie Romack", role: "Chief Digital Information Officer, ServiceNow", insight: "Romack scaled agents across IT, security, and operations at a company that sells workflow automation — she has both practitioner and platform credibility. Ask about failure modes." }],
      description: "From isolated agents to a fully agentic workforce across IT, security, and operations."
    },
    {
      time: "9:40 AM", title: "Inside the Future of Agentic Ecosystems", type: "keynote",
      speakers: [{ name: "Ali Farhadi", role: "CEO, Allen Institute for AI (Ai2)", insight: "Ai2 is one of the few major AI research orgs not beholden to a hyperscaler. Farhadi's perspective on agentic architectures will be more research-honest than most." }],
      description: "Shifting from isolated tools to coordinated systems capable of automating complex enterprise workflows."
    },
    {
      time: "10:05 AM", title: "The Agent Engine", type: "keynote",
      speakers: [{ name: "Ash Edwards", role: "Head of Forward Deployed Research Engineering, Poolside", insight: "Poolside is building AI for software engineers specifically. Edwards will speak to multi-agent pipelines from a deeply technical angle — worth attending if you're thinking about agentic tools for Cox." }],
      description: "Multi-agent pipelines, evaluation, and interoperable systems enabling real enterprise adoption."
    },
    {
      time: "11:00 AM", title: "From Messaging to Conversion with AI", type: "keynote",
      speakers: [{ name: "Andrew Bialecki", role: "Cofounder & Co-CEO, Klaviyo", insight: "Klaviyo runs AI on top of billions of customer events. Bialecki's talk will likely reveal how autonomous agents are already replacing human marketing decisions at scale." }],
      description: "How AI interprets data, adapts messaging, and takes action inside real systems."
    },
    {
      time: "11:30 AM", title: "Refactoring How We Code", type: "keynote",
      speakers: [
        { name: "Ziniu Wu", role: "Cofounder, G5 Labs; PhD '26, MIT CSAIL", insight: "A PhD student presenting alongside Accenture — rare pairing. Wu will likely bring the frontier research angle while Abbott grounds it in enterprise realities." },
        { name: "Michael Abbott", role: "Lead, Global Banking and Capital Markets, Accenture", insight: "Abbott navigates AI adoption inside one of the most regulated, risk-averse industries. His guardrails thinking is transferable to academic and institutional contexts." }
      ],
      description: "Co-development patterns, guardrails, and architectural shifts for AI-driven software development."
    },
    {
      time: "12:45 PM", title: "From Prompt to Agent: Build an Autonomous AI in 60 Min", type: "workshop",
      speakers: [{ name: "Santanu Bhattacharya", role: "Scientist, MIT Media Lab", insight: "Hands-on MIT Media Lab workshop. This is the most directly applicable session if you want to bring something concrete back to Cox." }],
      description: "Design, deploy, and test a working AI agent in 60 minutes. Hands-on workshop."
    },
    {
      time: "1:45 PM", title: "The Signals That Matter — MIT Insider's Panel", type: "panel",
      speakers: [
        { name: "Mat Honan", role: "Editor in Chief, MIT Technology Review", insight: "Three editors in one room — this is the editorial team's collective unfiltered read on AI's next chapter." },
        { name: "Will Douglas Heaven", role: "Senior Editor, AI, MIT Technology Review", insight: "Heaven is one of the most technically rigorous AI journalists writing today. His contrarian takes are worth capturing verbatim." },
        { name: "James O'Donnell", role: "Senior Reporter, AI, MIT Technology Review", insight: "O'Donnell covers AI's real-world deployments — he'll flag the gap between conference narrative and what's actually happening in the field." }
      ],
      description: "Behind-the-curtain editorial panel: trends, tensions, and early signals that haven't made headlines yet."
    },
    {
      time: "2:25 PM", title: "Building the Data Fabric for AI", type: "keynote",
      speakers: [{ name: "Anahita Tafvizi", role: "Chief Data and Analytics Officer, Snowflake", insight: "Tafvizi's core argument will likely be that most AI failures aren't model failures — they're data failures. Directly relevant to any institution wrestling with siloed systems." }],
      description: "How to build a governed data fabric that makes enterprise data accessible, trustworthy, and AI-ready."
    },
    {
      time: "2:55 PM", title: "Building the Orchestration Layer for AI", type: "keynote",
      speakers: [{ name: "Viren Baraiya", role: "CTO & Founder, Orkes", insight: "Orchestration is the unsexy work that makes AI actually run reliably. Baraiya will show the plumbing that most vendors skip over." }],
      description: "How orchestration layers provide structure, reliability, and control across multi-step AI operations."
    },
    {
      time: "3:20 PM", title: "Securing the New AI Stack", type: "keynote",
      speakers: [{ name: "Michael Spisak", role: "Managing Director Cybersecurity R&D, Unit 42, Palo Alto Networks", insight: "Unit 42 is Palo Alto's threat intelligence arm. Spisak will likely surface AI-specific attack vectors most organizations aren't defending against yet." }],
      description: "How to secure data, models, and workflows against leakage, shadow AI, insecure code, and model drift."
    },
    {
      time: "4:15 PM", title: "The Art of AI-Assisted Design", type: "keynote",
      speakers: [{ name: "Zach Lieberman", role: "Associate Professor, MIT Media Lab", insight: "Lieberman's creative coding work is genuinely boundary-pushing — his framing of AI as 'expanding what wasn't possible before' is worth stress-testing against your own faculty's skepticism." }],
      description: "AI as a creative partner: expanding how we communicate, prototype, and imagine new forms of interaction."
    },
    {
      time: "4:55 PM", title: "Rebuilding Creative Pipelines", type: "keynote",
      speakers: [{ name: "Scott Mann", role: "Cofounder & Co-CEO, Flawless", insight: "Flawless is doing AI-assisted film production. Mann's pipeline thinking translates directly to any content or curriculum production workflow." }],
      description: "Blending human direction with AI-assisted production to boost speed, quality, and personalized content."
    },
    {
      time: "5:25 PM", title: "The Future of Human Expression", type: "keynote",
      speakers: [{ name: "Duncan Crabtree-Ireland", role: "National Executive Director and Chief Negotiator, SAG-AFTRA", insight: "The person who negotiated AI protections for Hollywood actors. His framework for consent and control over digital likenesses is the most developed policy thinking in this space." }],
      description: "AI, authorship, consent, and control over creative work, human performance, and digital likenesses."
    },
  ],
  "Apr 23": [
    {
      time: "8:00 AM", title: "Editorial Breakfast", type: "networking",
      speakers: [{ name: "MIT Technology Review Editors", role: "MIT Technology Review", insight: "Small-group access to the editorial team. Bring your sharpest question — this is the highest signal-to-noise networking opportunity of the conference." }],
      description: "Direct conversation with MIT TR editors. In-person only."
    },
    {
      time: "9:10 AM", title: "Leading the AI Organization", type: "keynote",
      speakers: [{ name: "Kevin Delaney", role: "Cofounder & Editor in Chief, Charter", insight: "Charter covers the future of work — Delaney's lens is on what AI does to organizational design, not just individual roles. Relevant for anyone thinking about faculty or staff change management." }],
      description: "Emerging leadership models and team designs that redefine roles in an AI-integrated organization."
    },
    {
      time: "9:35 AM", title: "The Trust Recession", type: "keynote",
      speakers: [{ name: "Peter Smart", role: "CXO & Managing Partner, Fantasy", insight: "Smart's argument — that consumers now trust AI agents more than brands — has direct implications for how universities think about student-facing AI tools and institutional credibility." }],
      description: "How discovery, evaluation, and loyalty shift when AI agents mediate consumer decisions."
    },
    {
      time: "10:05 AM", title: "Reskilling the Frontline for the AI Era", type: "panel",
      speakers: [
        { name: "Melissa Krchma", role: "Director, Workplace & Digital Empowerment, Bluedog Design", insight: "Krchma works on the human side of digital transformation — her frameworks for reskilling distributed teams are transferable to academic staff and faculty contexts." },
        { name: "Sabrina Mansur", role: "Director, Massachusetts AI Hub", insight: "State-level AI policy and workforce development. Mansur will have the broadest view of what skills gaps look like across industries — useful calibration data." }
      ],
      description: "Redesigning roles and reskilling large, distributed teams across logistics, operations, and HR."
    },
    {
      time: "11:00 AM", title: "From Models to Medicines", type: "keynote",
      speakers: [{ name: "Gevorg Grigoryan", role: "Cofounder & CTO, Generate:Biomedicines", insight: "Grigoryan's work on protein-generating models is a concrete example of AI as a design discipline — useful framing for faculty in research-heavy departments wondering what AI means for their field." }],
      description: "Generative AI turning biology into a design discipline: generating therapeutic candidates before lab testing."
    },
    {
      time: "11:35 AM", title: "Embodied AI Comes to Life", type: "keynote",
      speakers: [
        { name: "Mikell Taylor", role: "Director, Robotics Strategy, General Motors", insight: "GM is deploying robots alongside humans on factory floors — Taylor's ground-level reality is much further along than most conference talk." },
        { name: "Aaron Prather", role: "Director, ASTM International", insight: "ASTM sets safety and testing standards. Prather will push back on optimism with standards and governance realities — the grounding voice in this session." }
      ],
      description: "Adaptable, general-purpose robotic systems moving from demos to real participation alongside people."
    },
    {
      time: "12:00 PM", title: "The Shape of Tomorrow's AI", type: "keynote",
      speakers: [{ name: "David Cox", role: "IBM Director, MIT-IBM Watson AI Lab", insight: "Cox runs one of the most productive AI research partnerships in the world. His closing talk will likely distinguish frontier capabilities from near-term reality — a useful mental model for planning." }],
      description: "Frontier research: models, reasoning, robotics, and multimodal understanding. Closing keynote."
    },
    {
      time: "1:00 PM", title: "MIT Media Lab Private Tour", type: "networking",
      speakers: [],
      description: "Private tour of MIT Media Lab research spaces — rarely open to visitors. 40 years of boundary-crossing work, including research groups where AI is the primary focus and those where it's quietly embedded in what they build, test, and imagine next. In-person only."
    },
    {
      time: "2:30 PM", title: "Box Content + AI Summit", type: "workshop",
      speakers: [{ name: "Box & MIT Technology Review", role: "Co-hosted session", insight: "Focus areas: Box Agents, Extract, and Automate — all directly applicable to institutional document workflows, content governance, and agentic automation at Cox. Ask about security and compliance models for higher ed." }],
      description: "Private session co-hosted with Box. Strategic insights on agentic AI platforms, interactive workshop on Box AI essentials, live demos of AI-powered workflows, and industry perspectives on secure AI implementation. Builds on EmTech AI conversations."
    },
  ]
};

// ── RECOMMENDATIONS ──────────────────────────────────────────────────────────
const CONFIRMED_SESSIONS = [
  { day: "Apr 21", title: "AI Leadership Roundtables",                          note: "2:30 PM · Registered" },
  { day: "Apr 21", title: "Welcome Remarks",                                    note: "4:00 PM · Opening block" },
  { day: "Apr 21", title: "10 Things That Matter in AI Right Now",              note: "4:35 PM · Opening block" },
  { day: "Apr 21", title: "The Rise of the AI Platform",                        note: "5:10 PM · Opening block" },
  { day: "Apr 21", title: "Hallucinations, Hype, and the Realities of AI",     note: "5:35 PM · Opening block" },
  { day: "Apr 22", title: "MIT Campus Tour",                                    note: "7:45 AM · Registered" },
  { day: "Apr 22", title: "From Prompt to Agent: Build an Autonomous AI in 60 Min", note: "12:45 PM · Registered" },
  { day: "Apr 23", title: "MIT Media Lab Private Tour",                         note: "Post-lunch · Rare access — registered" },
  { day: "Apr 23", title: "Box Content + AI Summit",                            note: "Post-tour · Agentic platform demos — registered" },
];

const SKIP_SESSIONS = [
  {
    day: "Apr 22", title: "From Messaging to Conversion with AI",
    reason: "Klaviyo is a marketing automation platform. Interesting at scale but low translation value for Cox faculty workflows. Use this slot for hallway networking — the people leaving morning sessions are worth talking to."
  },
  {
    day: "Apr 22", title: "Rewiring the Sales Engine for AI",
    reason: "Gong.io is B2B sales intelligence. Strong demo but minimal relevance to your role. Skip it and grab coffee near the main hall — this is when senior leaders decompress and have real conversations."
  },
  {
    day: "Apr 23", title: "From Models to Medicines",
    reason: "Genuinely fascinating biotech AI research, but thin translation to Cox unless you have active research faculty in that space. Good time to write up notes from the morning before the closing keynote."
  },
];


const RECOMMENDATIONS = [
  {
    bucket: "Bring Back to Cox",
    icon: "🏫",
    color: SMU.teal,
    description: "Direct translation value — pilot ideas, faculty strategy, or workforce framing you can act on within 90 days.",
    sessions: [
      {
        day: "Apr 21", title: "From Pilots to Production",
        why: "Donna Morris scaled AI across 1.6M Walmart employees — most of whom didn't ask for it. Faculty resistance is your daily reality. Her change management framing translates directly."
      },
      {
        day: "Apr 21", title: "Hallucinations, Hype, and the Realities of AI",
        why: "Daniel Huttenlocher makes the honest case for AI's limits — no vendor spin. This is the framing your most skeptical faculty need, and you'll be sharper in that conversation after this."
      },
      {
        day: "Apr 22", title: "How to Build an Agentic Workforce",
        why: "ServiceNow deployed agents across resistant operations teams. The rollout patterns map well to staff and faculty workflows at Cox."
      },
      {
        day: "Apr 23", title: "Reskilling the Frontline for the AI Era",
        why: "Directly applicable to your AI Sprint and faculty development work. The distributed reskilling framing is exactly the challenge you're navigating right now."
      },
      {
        day: "Apr 23", title: "Leading the AI Organization",
        why: "Brings language you can use with deans about how Cox should be structured for AI adoption — org design, not just tooling."
      },
    ]
  },
  {
    bucket: "Calibrate & Verify",
    icon: "🧭",
    color: SMU.blue,
    description: "Test your assumptions — find out if the ambiguity you feel at Cox is universal or specific to academic environments.",
    sessions: [
      {
        day: "Apr 21", title: "10 Things That Matter in AI Right Now",
        why: "MIT TR's editorial team's real vs. hype read for 2026. Use this as your calibration baseline for the whole conference."
      },
      {
        day: "Apr 22", title: "The Signals That Matter — MIT Insider's Panel",
        why: "Three editors, unfiltered. Highest-density signal session of the conference. If you only attend one panel, this is it."
      },
      {
        day: "Apr 22", title: "Building the Data Fabric for AI",
        why: "Most AI failures aren't model problems — they're data problems. Will confirm or challenge where Cox's infrastructure gaps actually sit."
      },
      {
        day: "Apr 23", title: "The Trust Recession",
        why: "Students trusting AI agents more than institutions has direct implications for how Cox's tools are perceived. Worth pressure-testing this thesis."
      },
    ]
  },
  {
    bucket: "Strategic Horizon",
    icon: "🔭",
    color: SMU.salmon,
    description: "Won't pay off this semester — but shapes how you advise leadership over the next 12–24 months.",
    sessions: [
      {
        day: "Apr 21", title: "The Rise of the AI Platform",
        why: "OpenAI's head of ChatGPT engineering rarely speaks publicly. What he says about AI as infrastructure will shape what tools are available to higher ed within 18 months."
      },
      {
        day: "Apr 22", title: "Inside the Future of Agentic Ecosystems",
        why: "Ai2 is independent of the hyperscalers — Farhadi's view on agentic systems is more research-honest than most. Useful for long-range planning."
      },
      {
        day: "Apr 22", title: "Securing the New AI Stack",
        why: "Shadow AI, insecure code, model drift — these governance risks will land on your desk within a year. Better to have the vocabulary now."
      },
      {
        day: "Apr 23", title: "The Shape of Tomorrow's AI",
        why: "Closing keynote from the MIT-IBM Watson AI Lab director. His job is separating frontier from near-term reality — exactly the mental model you need for advising Cox leadership."
      },
    ]
  }
];

const READINESS_QUESTIONS = [
  {
    id: "strategy",
    question: "How would you describe your organization's AI strategy?",
    options: [
      { value: 1, label: "No formal strategy yet" },
      { value: 2, label: "Strategy exists but lives in a document" },
      { value: 3, label: "Strategy is active with some initiatives underway" },
      { value: 4, label: "Strategy is embedded in operations with clear owners" },
    ]
  },
  {
    id: "pilots",
    question: "Where are you on the pilot-to-production journey?",
    options: [
      { value: 1, label: "Haven't started pilots yet" },
      { value: 2, label: "Running pilots, but they stay pilots" },
      { value: 3, label: "One or two pilots have moved to production" },
      { value: 4, label: "Multiple AI systems running in production" },
    ]
  },
  {
    id: "data",
    question: "How AI-ready is your data infrastructure?",
    options: [
      { value: 1, label: "Siloed, inconsistent, not governed" },
      { value: 2, label: "Partially organized but not AI-ready" },
      { value: 3, label: "Governed and accessible for most use cases" },
      { value: 4, label: "Clean, federated, and actively powering AI" },
    ]
  },
  {
    id: "workforce",
    question: "How prepared is your team for AI-augmented work?",
    options: [
      { value: 1, label: "Most people are uncertain or skeptical" },
      { value: 2, label: "A few early adopters, broad hesitation" },
      { value: 3, label: "Active upskilling programs underway" },
      { value: 4, label: "AI literacy is embedded in how we work" },
    ]
  },
  {
    id: "governance",
    question: "How does your organization handle AI risk and governance?",
    options: [
      { value: 1, label: "No formal policies — we're figuring it out" },
      { value: 2, label: "Policies drafted but not consistently applied" },
      { value: 3, label: "Governance framework with active oversight" },
      { value: 4, label: "Mature framework with regular audits and updates" },
    ]
  }
];

const READINESS_PROFILES = [
  { min: 5,  max: 9,  label: "Explorer",   color: SMU.teal,  description: "You're at the beginning of a real journey. The ambiguity you feel is normal — most organizations at your stage are in the same fog. Focus on finding one high-value use case and proving it fully before scaling." },
  { min: 10, max: 14, label: "Builder",    color: SMU.blue,  description: "You're making progress but haven't broken through yet. The pilot-to-production gap is your central challenge. Sessions on data fabric, orchestration, and agentic workforce will speak directly to where you are." },
  { min: 15, max: 17, label: "Integrator", color: SMU.red,   description: "You've moved from experiments to execution. The hard work now is cross-functional alignment and maintaining momentum. Watch for sessions on governance and the human side of AI transformation." },
  { min: 18, max: 20, label: "Operator",   color: "#E89A00", description: "AI is embedded in how your organization runs. Your peers at this conference will likely be looking to you as much as the speakers. Your challenge is staying ahead of security, drift, and the next wave." }
];

const SESSION_TYPES = {
  keynote:    { label: "Keynote",    color: SMU.blue },
  panel:      { label: "Panel",      color: SMU.teal },
  workshop:   { label: "Workshop",   color: SMU.red },
  research:   { label: "Research",   color: SMU.salmon },
  networking: { label: "Networking", color: "#E89A00" },
  logistics:  { label: "Logistics",  color: SMU.textMuted },
};

// ── STORAGE HELPERS ──────────────────────────────────────────────────────────
const STORAGE_KEY = "emtech2026_notes";

function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveNotes(notes) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(notes)); } catch {}
}

// ── COMPONENTS ───────────────────────────────────────────────────────────────

function Badge({ type }) {
  const t = SESSION_TYPES[type] || SESSION_TYPES.keynote;
  return (
    <span style={{
      fontSize: "10px", fontWeight: 700, letterSpacing: "0.07em",
      textTransform: "uppercase", padding: "2px 8px", borderRadius: "4px",
      background: t.color + "18", color: t.color, border: `1px solid ${t.color}40`
    }}>{t.label}</span>
  );
}

function NoteForm({ onSave, onCancel }) {
  const [fields, setFields] = useState({ bigIdea: "", coxApplication: "", watchOut: "", quoteToShare: "" });
  const hasAny = Object.values(fields).some(v => v.trim().length > 0);

  return (
    <div style={{ marginTop: "14px" }}>
      {/* Framework reminder */}
      <div style={{
        background: SMU.blueLight, border: `1px solid ${SMU.border}`,
        borderRadius: "8px", padding: "10px 12px", marginBottom: "12px",
        display: "flex", alignItems: "flex-start", gap: "8px"
      }}>
        <span style={{ fontSize: "11px" }}>💬</span>
        <span style={{ fontSize: "11px", color: SMU.textSecondary, lineHeight: 1.6 }}>
          Fill in what you captured — you don't need all four. Even one field is useful.
        </span>
      </div>

      {NOTE_FIELDS.map(field => (
        <div key={field.id} style={{ marginBottom: "10px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "5px" }}>
            <span style={{ fontSize: "13px" }}>{field.icon}</span>
            <span style={{ fontSize: "11px", fontWeight: 700, color: field.color, textTransform: "uppercase", letterSpacing: "0.07em" }}>
              {field.label}
            </span>
          </div>
          <textarea
            value={fields[field.id]}
            onChange={e => setFields(f => ({ ...f, [field.id]: e.target.value }))}
            placeholder={field.placeholder}
            rows={2}
            style={{
              width: "100%", background: SMU.bg, border: `1px solid ${SMU.borderStrong}`,
              borderRadius: "7px", padding: "8px 10px", color: SMU.textPrimary,
              fontSize: "13px", resize: "none", outline: "none",
              fontFamily: "inherit", lineHeight: 1.55,
              borderLeft: `3px solid ${field.color}`,
              boxSizing: "border-box",
            }}
          />
        </div>
      ))}

      <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
        <button
          disabled={!hasAny}
          onClick={() => { if (hasAny) { onSave(fields); } }}
          style={{
            fontSize: "12px", padding: "8px 18px", borderRadius: "7px", cursor: hasAny ? "pointer" : "not-allowed",
            background: hasAny ? SMU.blue : SMU.border, border: "none",
            color: hasAny ? "#fff" : SMU.textMuted, fontWeight: 700,
            boxShadow: hasAny ? `0 2px 8px rgba(53,76,161,0.2)` : "none"
          }}>Save Notes</button>
        <button onClick={onCancel} style={{
          fontSize: "12px", padding: "8px 14px", borderRadius: "7px", cursor: "pointer",
          background: SMU.surface, border: `1px solid ${SMU.border}`, color: SMU.textMuted
        }}>Cancel</button>
      </div>
    </div>
  );
}

function NoteDisplay({ note }) {
  const filledFields = NOTE_FIELDS.filter(f => note[f.id] && note[f.id].trim());
  if (filledFields.length === 0) return null;
  return (
    <div style={{ marginTop: "10px" }}>
      {filledFields.map(field => (
        <div key={field.id} style={{
          display: "flex", gap: "8px", alignItems: "flex-start",
          background: field.color + "08", border: `1px solid ${field.color}25`,
          borderLeft: `3px solid ${field.color}`,
          borderRadius: "7px", padding: "8px 10px", marginBottom: "7px"
        }}>
          <span style={{ fontSize: "13px", marginTop: "1px" }}>{field.icon}</span>
          <div>
            <div style={{ fontSize: "10px", fontWeight: 700, color: field.color, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: "3px" }}>
              {field.label}
            </div>
            <div style={{ fontSize: "13px", color: SMU.textPrimary, lineHeight: 1.6 }}>{note[field.id]}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function SessionCard({ session, onAddNote, onUpdateNote, notes, activeDay, initialExpanded }) {
  const [expanded, setExpanded] = useState(initialExpanded || false);
  const [showNoteForm, setShowNoteForm] = useState(false);
  const sessionKey = `${activeDay}||${session.time}||${session.title}`;
  const existingNote = notes.find(n => n.sessionKey === sessionKey);
  const filledCount = existingNote
    ? NOTE_FIELDS.filter(f => existingNote[f.id] && existingNote[f.id].trim()).length
    : 0;

  const handleSave = (fields) => {
    const noteData = {
      sessionKey,
      sessionTitle: session.title,
      day: activeDay,
      time: session.time,
      savedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      ...fields
    };
    if (existingNote) { onUpdateNote(noteData); } else { onAddNote(noteData); }
    setShowNoteForm(false);
  };

  return (
    <div style={{
      background: SMU.surface, border: `1px solid ${SMU.border}`,
      borderRadius: "12px", padding: "14px 16px", marginBottom: "8px",
      cursor: "pointer", transition: "box-shadow 0.2s",
      borderLeft: expanded ? `3px solid ${SMU.blue}` : `3px solid transparent`,
      boxShadow: expanded ? `0 2px 12px rgba(53,76,161,0.08)` : "0 1px 3px rgba(0,0,0,0.04)"
    }} onClick={() => { setExpanded(e => !e); if (showNoteForm) setShowNoteForm(false); }}>

      <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
        <div style={{ minWidth: "64px", fontSize: "11px", color: SMU.textMuted, paddingTop: "3px", fontFamily: "monospace", fontWeight: 600 }}>
          {session.time}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "3px" }}>
            <span style={{ fontSize: "14px", fontWeight: 600, color: SMU.textPrimary }}>{session.title}</span>
            <Badge type={session.type} />
            {filledCount > 0 && (
              <span style={{
                fontSize: "10px", background: SMU.blue, color: "#fff",
                borderRadius: "10px", padding: "1px 7px", fontWeight: 700, marginLeft: "auto"
              }}>{filledCount} note{filledCount > 1 ? "s" : ""}</span>
            )}
          </div>
          {session.speakers.length > 0 && (
            <div style={{ fontSize: "12px", color: SMU.textSecondary }}>
              {session.speakers.map(s => s.name).join(" · ")}
            </div>
          )}
        </div>
        <div style={{ color: SMU.textMuted, fontSize: "12px", transform: expanded ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▾</div>
      </div>

      {expanded && (
        <div onClick={e => e.stopPropagation()} style={{ marginTop: "14px", paddingTop: "14px", borderTop: `1px solid ${SMU.border}` }}>
          <p style={{ fontSize: "13px", color: SMU.textSecondary, marginBottom: "14px", lineHeight: 1.65 }}>{session.description}</p>

          {session.speakers.map((sp, i) => (
            <div key={i} style={{
              background: SMU.blueLight, border: `1px solid ${SMU.border}`,
              borderRadius: "8px", padding: "12px", marginBottom: "8px"
            }}>
              <div style={{ fontSize: "13px", fontWeight: 700, color: SMU.textPrimary, marginBottom: "1px" }}>{sp.name}</div>
              <div style={{ fontSize: "11px", color: SMU.textMuted, marginBottom: "8px" }}>{sp.role}</div>
              <div style={{ fontSize: "12px", color: SMU.blue, lineHeight: 1.65 }}>💡 {sp.insight}</div>
            </div>
          ))}

          {existingNote && !showNoteForm && (
            <>
              <div style={{ fontSize: "10px", color: SMU.textMuted, textTransform: "uppercase", letterSpacing: "0.07em", fontWeight: 700, marginTop: "14px", marginBottom: "8px" }}>
                Your Notes · {existingNote.savedAt}
              </div>
              <NoteDisplay note={existingNote} />
              <button onClick={() => setShowNoteForm(true)} style={{
                marginTop: "10px", fontSize: "12px", color: SMU.textSecondary,
                background: SMU.blueLight, border: `1px solid ${SMU.border}`,
                borderRadius: "6px", padding: "6px 14px", cursor: "pointer", fontWeight: 600
              }}>✏️ Edit Notes</button>
            </>
          )}

          {!existingNote && !showNoteForm && (
            <button onClick={() => setShowNoteForm(true)} style={{
              marginTop: "4px", fontSize: "12px", color: SMU.blue,
              background: SMU.blueLight, border: `1px solid ${SMU.borderStrong}`,
              borderRadius: "7px", padding: "8px 16px", cursor: "pointer", fontWeight: 700,
              width: "100%", textAlign: "center"
            }}>+ Capture Notes for This Session</button>
          )}

          {showNoteForm && (
            <NoteForm
              initialValues={existingNote || {}}
              onSave={handleSave}
              onCancel={() => setShowNoteForm(false)}
            />
          )}
        </div>
      )}
    </div>
  );
}

function RecommendedTab({ notes, onAddNote, onUpdateNote, onDeepLink }) {
  const allRecommended = RECOMMENDATIONS.flatMap(b => b.sessions.map(s => ({ ...s, bucket: b.bucket })));
  const totalSessions = allRecommended.length + CONFIRMED_SESSIONS.length;

  // Sessions that exist in AGENDA (for deep linking)
  const agendaExists = (day, title) => AGENDA[day]?.some(s => s.title === title);

  return (
    <div>
      {/* Header context */}
      <div style={{
        background: SMU.blueLight, border: `1px solid ${SMU.border}`,
        borderRadius: "10px", padding: "14px 16px", marginBottom: "20px"
      }}>
        <div style={{ fontSize: "13px", fontWeight: 700, color: SMU.textPrimary, marginBottom: "4px" }}>
          Your Personalized Schedule
        </div>
        <div style={{ fontSize: "12px", color: SMU.textSecondary, lineHeight: 1.6 }}>
          {totalSessions} sessions selected based on your role at Cox, your active projects, and your goal of calibrating AI strategy against peers. Tap any session to open the full card and take notes.
        </div>
      </div>

      {/* Confirmed sessions */}
      <div style={{ marginBottom: "24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
          <span style={{ fontSize: "14px" }}>✅</span>
          <span style={{ fontSize: "11px", fontWeight: 700, color: SMU.textPrimary, textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Already Registered
          </span>
          <div style={{ flex: 1, height: "1px", background: SMU.border }} />
        </div>
        {CONFIRMED_SESSIONS.map((s, i) => {
          const session = AGENDA[s.day]?.find(a => a.title === s.title);
          const sessionKey = `${s.day}||${session?.time || ""}||${s.title}`;
          const hasNote = notes.some(n => n.sessionKey === sessionKey);
          const canLink = agendaExists(s.day, s.title);
          return (
            <div key={i}
              onClick={() => canLink && onDeepLink(s.day, s.title)}
              style={{
                background: SMU.surface, border: `1.5px solid #34A853`,
                borderRadius: "10px", padding: "12px 14px", marginBottom: "8px",
                cursor: canLink ? "pointer" : "default",
                display: "flex", alignItems: "center", gap: "12px",
                boxShadow: "0 1px 4px rgba(52,168,83,0.08)"
              }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "13px", fontWeight: 700, color: SMU.textPrimary }}>{s.title}</span>
                  {hasNote && (
                    <span style={{ fontSize: "10px", background: SMU.blue, color: "#fff", borderRadius: "10px", padding: "1px 7px", fontWeight: 700 }}>noted</span>
                  )}
                </div>
                <div style={{ fontSize: "11px", color: "#34A853", marginTop: "2px", fontWeight: 600 }}>{s.note}</div>
              </div>
              {canLink && <span style={{ fontSize: "11px", color: SMU.textMuted }}>→</span>}
            </div>
          );
        })}
      </div>

      {/* Recommendation buckets */}
      {RECOMMENDATIONS.map((bucket, bi) => (
        <div key={bi} style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
            <span style={{ fontSize: "14px" }}>{bucket.icon}</span>
            <span style={{ fontSize: "11px", fontWeight: 700, color: bucket.color, textTransform: "uppercase", letterSpacing: "0.08em" }}>
              {bucket.bucket}
            </span>
            <div style={{ flex: 1, height: "1px", background: SMU.border }} />
          </div>
          <div style={{ fontSize: "12px", color: SMU.textMuted, marginBottom: "12px", paddingLeft: "22px", lineHeight: 1.5 }}>
            {bucket.description}
          </div>
          {bucket.sessions.map((s, si) => {
            const session = AGENDA[s.day]?.find(a => a.title === s.title);
            const sessionKey = `${s.day}||${session?.time || ""}||${s.title}`;
            const hasNote = notes.some(n => n.sessionKey === sessionKey);
            return (
              <div key={si} onClick={() => onDeepLink(s.day, s.title)} style={{
                background: SMU.surface, border: `1px solid ${SMU.border}`,
                borderLeft: `3px solid ${bucket.color}`,
                borderRadius: "10px", padding: "12px 14px", marginBottom: "8px",
                cursor: "pointer", boxShadow: "0 1px 3px rgba(0,0,0,0.04)"
              }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "8px" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "4px" }}>
                      <span style={{ fontSize: "13px", fontWeight: 700, color: SMU.textPrimary }}>{s.title}</span>
                      {hasNote && (
                        <span style={{ fontSize: "10px", background: SMU.blue, color: "#fff", borderRadius: "10px", padding: "1px 7px", fontWeight: 700 }}>noted</span>
                      )}
                    </div>
                    <div style={{ fontSize: "11px", color: SMU.textMuted, marginBottom: "6px", fontWeight: 600 }}>
                      {s.day} · {session?.time || ""}
                      {session?.speakers?.length > 0 && ` · ${session.speakers.map(sp => sp.name).join(", ")}`}
                    </div>
                    <div style={{ fontSize: "12px", color: SMU.textSecondary, lineHeight: 1.6 }}>
                      <span style={{ color: bucket.color, fontWeight: 700 }}>Why for you: </span>{s.why}
                    </div>
                  </div>
                  <span style={{ fontSize: "11px", color: SMU.textMuted, paddingTop: "2px", flexShrink: 0 }}>→</span>
                </div>
              </div>
            );
          })}
        </div>
      ))}

      {/* Skip section */}
      <div style={{ marginBottom: "24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
          <span style={{ fontSize: "14px" }}>⏭️</span>
          <span style={{ fontSize: "11px", fontWeight: 700, color: SMU.textMuted, textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Consider Skipping
          </span>
          <div style={{ flex: 1, height: "1px", background: SMU.border }} />
        </div>
        <div style={{ fontSize: "12px", color: SMU.textMuted, marginBottom: "12px", paddingLeft: "22px", lineHeight: 1.5 }}>
          These sessions are on the agenda but have low translation value for your role. Use these slots for networking or note review.
        </div>
        {SKIP_SESSIONS.map((s, i) => {
          const session = AGENDA[s.day]?.find(a => a.title === s.title);
          return (
            <div key={i} style={{
              background: "#FAFAFA", border: `1px solid ${SMU.border}`,
              borderLeft: `3px solid ${SMU.textMuted}`,
              borderRadius: "10px", padding: "12px 14px", marginBottom: "8px",
              opacity: 0.8
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "4px" }}>
                <span style={{ fontSize: "13px", fontWeight: 700, color: SMU.textSecondary, textDecoration: "line-through" }}>{s.title}</span>
              </div>
              <div style={{ fontSize: "11px", color: SMU.textMuted, marginBottom: "5px", fontWeight: 600 }}>
                {s.day} · {session?.time || ""}
              </div>
              <div style={{ fontSize: "12px", color: SMU.textMuted, lineHeight: 1.6 }}>
                <span style={{ fontWeight: 700 }}>Instead: </span>{s.reason}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AgendaTab({ notes, onAddNote, onUpdateNote, deepLinkTarget, onDeepLinkConsumed }) {
  const days = Object.keys(AGENDA);
  const [activeDay, setActiveDay] = useState(days[0]);
  const [targetKey, setTargetKey] = useState(null);

  useEffect(() => {
    if (deepLinkTarget) {
      const { day, title } = deepLinkTarget;
      setActiveDay(day);
      const session = AGENDA[day]?.find(s => s.title === title);
      if (session) {
        const key = `${day}||${session.time}||${title}`;
        setTargetKey(key);
        setTimeout(() => {
          document.getElementById(key)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 150);
      }
      onDeepLinkConsumed();
    }
  }, [deepLinkTarget]);

  return (
    <div>
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        {days.map(d => (
          <button key={d} onClick={() => setActiveDay(d)} style={{
            fontSize: "12px", fontWeight: 700, padding: "7px 16px", borderRadius: "8px",
            cursor: "pointer", transition: "all 0.2s",
            background: activeDay === d ? SMU.blue : SMU.surface,
            border: activeDay === d ? `1px solid ${SMU.blue}` : `1px solid ${SMU.border}`,
            color: activeDay === d ? "#fff" : SMU.textSecondary,
            boxShadow: activeDay === d ? `0 2px 8px rgba(53,76,161,0.2)` : "none"
          }}>{d}</button>
        ))}
      </div>
      {AGENDA[activeDay].map((session, i) => {
        const key = `${activeDay}||${session.time}||${session.title}`;
        return (
          <div id={key} key={key}>
            <SessionCard
              session={session}
              notes={notes}
              onAddNote={onAddNote}
              onUpdateNote={onUpdateNote}
              activeDay={activeDay}
              initialExpanded={targetKey === key}
            />
          </div>
        );
      })}
    </div>
  );
}

function NotesTab({ notes, onClear }) {
  if (notes.length === 0) {
    return (
      <div style={{ textAlign: "center", paddingTop: "60px" }}>
        <div style={{ fontSize: "40px", marginBottom: "12px" }}>📋</div>
        <div style={{ fontSize: "14px", color: SMU.textSecondary, fontWeight: 600 }}>No notes yet.</div>
        <div style={{ fontSize: "12px", marginTop: "6px", color: SMU.textMuted }}>
          Open a session in the Agenda tab and capture your first notes.
        </div>
      </div>
    );
  }

  const totalFields = notes.reduce((acc, n) =>
    acc + NOTE_FIELDS.filter(f => n[f.id] && n[f.id].trim()).length, 0);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <div style={{ fontSize: "12px", color: SMU.textSecondary, fontWeight: 600 }}>
          {notes.length} session{notes.length !== 1 ? "s" : ""} · {totalFields} field{totalFields !== 1 ? "s" : ""} captured
        </div>
        <button onClick={onClear} style={{
          fontSize: "11px", color: SMU.textMuted, background: SMU.surface,
          border: `1px solid ${SMU.border}`, borderRadius: "6px", padding: "4px 10px", cursor: "pointer"
        }}>Clear all</button>
      </div>

      {["Apr 21", "Apr 22", "Apr 23"].map(day => {
        const dayNotes = notes.filter(n => n.day === day);
        if (dayNotes.length === 0) return null;
        return (
          <div key={day} style={{ marginBottom: "28px" }}>
            <div style={{
              fontSize: "10px", color: SMU.textMuted, textTransform: "uppercase",
              letterSpacing: "0.1em", marginBottom: "12px", fontWeight: 700,
              display: "flex", alignItems: "center", gap: "8px"
            }}>
              <span>{day}</span>
              <div style={{ flex: 1, height: "1px", background: SMU.border }} />
            </div>
            {dayNotes.map((note, i) => (
              <div key={i} style={{
                background: SMU.surface, border: `1px solid ${SMU.border}`,
                borderRadius: "12px", padding: "14px 16px", marginBottom: "10px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.04)"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 700, color: SMU.textPrimary }}>{note.sessionTitle}</div>
                    <div style={{ fontSize: "11px", color: SMU.textMuted, marginTop: "2px" }}>{note.time} · saved {note.savedAt}</div>
                  </div>
                </div>
                <NoteDisplay note={note} />
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function ReadinessTab() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = READINESS_QUESTIONS.every(q => answers[q.id]);
  const total = Object.values(answers).reduce((a, b) => a + b, 0);
  const profile = READINESS_PROFILES.find(p => total >= p.min && total <= p.max);

  const dims = [
    { id: "strategy",   label: "Strategy" },
    { id: "pilots",     label: "Pilots" },
    { id: "data",       label: "Data" },
    { id: "workforce",  label: "Workforce" },
    { id: "governance", label: "Governance" },
  ];

  return (
    <div>
      {!submitted ? (
        <div>
          <div style={{ marginBottom: "24px", padding: "16px", background: SMU.blueLight, borderRadius: "10px", border: `1px solid ${SMU.border}` }}>
            <div style={{ fontSize: "15px", fontWeight: 700, color: SMU.textPrimary, marginBottom: "6px" }}>AI Readiness Mirror</div>
            <div style={{ fontSize: "13px", color: SMU.textSecondary, lineHeight: 1.65 }}>
              Five questions. Honest answers. Find out where you actually sit on the AI integration spectrum — and whether others at this conference are in the same fog.
            </div>
          </div>

          {READINESS_QUESTIONS.map((q, qi) => (
            <div key={q.id} style={{ marginBottom: "20px" }}>
              <div style={{ fontSize: "13px", fontWeight: 700, color: SMU.textPrimary, marginBottom: "10px" }}>
                <span style={{ color: SMU.textMuted, marginRight: "6px" }}>{qi + 1}.</span>{q.question}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {q.options.map(opt => (
                  <button key={opt.value} onClick={() => setAnswers(a => ({ ...a, [q.id]: opt.value }))} style={{
                    textAlign: "left", padding: "10px 14px", borderRadius: "8px", cursor: "pointer",
                    fontSize: "13px", transition: "all 0.15s",
                    background: answers[q.id] === opt.value ? SMU.blueLight : SMU.surface,
                    border: answers[q.id] === opt.value ? `1.5px solid ${SMU.blue}` : `1px solid ${SMU.border}`,
                    color: answers[q.id] === opt.value ? SMU.blue : SMU.textSecondary,
                    fontWeight: answers[q.id] === opt.value ? 600 : 400
                  }}>
                    {answers[q.id] === opt.value && <span style={{ marginRight: "8px", color: SMU.blue }}>✓</span>}
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <button disabled={!allAnswered} onClick={() => setSubmitted(true)} style={{
            width: "100%", padding: "13px", borderRadius: "10px", fontSize: "14px", fontWeight: 700,
            cursor: allAnswered ? "pointer" : "not-allowed", transition: "all 0.2s",
            background: allAnswered ? SMU.blue : SMU.border,
            border: "none", color: allAnswered ? "#fff" : SMU.textMuted,
            boxShadow: allAnswered ? `0 4px 14px rgba(53,76,161,0.25)` : "none", marginTop: "8px"
          }}>
            {allAnswered ? "See My Profile →" : `Answer all 5 questions (${Object.keys(answers).length}/5)`}
          </button>
        </div>
      ) : (
        <div>
          <div style={{
            background: `linear-gradient(135deg, ${profile.color}12, ${profile.color}05)`,
            border: `1.5px solid ${profile.color}40`,
            borderRadius: "16px", padding: "24px", marginBottom: "24px", textAlign: "center"
          }}>
            <div style={{ fontSize: "10px", color: SMU.textMuted, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "8px", fontWeight: 700 }}>Your AI Readiness Profile</div>
            <div style={{ fontSize: "34px", fontWeight: 800, color: profile.color, marginBottom: "10px", fontFamily: "Georgia, serif" }}>{profile.label}</div>
            <div style={{ fontSize: "13px", color: SMU.textSecondary, lineHeight: 1.75 }}>{profile.description}</div>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <div style={{ fontSize: "10px", color: SMU.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "12px", fontWeight: 700 }}>Dimension Breakdown</div>
            {dims.map(d => (
              <div key={d.id} style={{ marginBottom: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                  <span style={{ fontSize: "12px", color: SMU.textSecondary, fontWeight: 600 }}>{d.label}</span>
                  <span style={{ fontSize: "11px", color: SMU.textMuted }}>{answers[d.id]}/4</span>
                </div>
                <div style={{ height: "5px", background: SMU.border, borderRadius: "3px" }}>
                  <div style={{ height: "100%", width: `${(answers[d.id] / 4) * 100}%`, background: profile.color, borderRadius: "3px", transition: "width 0.7s ease" }} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: SMU.blueLight, border: `1px solid ${SMU.border}`, borderRadius: "10px", padding: "16px" }}>
            <div style={{ fontSize: "10px", color: SMU.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "10px", fontWeight: 700 }}>Sessions to prioritize</div>
            {total <= 9  && <div style={{ fontSize: "13px", color: SMU.textSecondary, lineHeight: 1.8 }}>• From Pilots to Production (Walmart)<br />• Building the Data Fabric for AI<br />• Reskilling the Frontline for the AI Era</div>}
            {total >= 10 && total <= 14 && <div style={{ fontSize: "13px", color: SMU.textSecondary, lineHeight: 1.8 }}>• How to Build an Agentic Workforce<br />• Building the Orchestration Layer for AI<br />• The Signals That Matter — MIT Insider's Panel</div>}
            {total >= 15 && total <= 17 && <div style={{ fontSize: "13px", color: SMU.textSecondary, lineHeight: 1.8 }}>• The Trust Recession<br />• Securing the New AI Stack<br />• Leading the AI Organization</div>}
            {total >= 18 && <div style={{ fontSize: "13px", color: SMU.textSecondary, lineHeight: 1.8 }}>• The Shape of Tomorrow's AI (closing keynote)<br />• Embodied AI Comes to Life<br />• The Agent Engine</div>}
          </div>

          <button onClick={() => { setAnswers({}); setSubmitted(false); }} style={{
            marginTop: "14px", width: "100%", padding: "10px", borderRadius: "8px",
            fontSize: "12px", color: SMU.textMuted, background: SMU.surface,
            border: `1px solid ${SMU.border}`, cursor: "pointer", fontWeight: 600
          }}>Retake assessment</button>
        </div>
      )}
    </div>
  );
}

// ── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [activeTab, setActiveTab] = useState("recommended");
  const [notes, setNotes] = useState(loadNotes);
  const [deepLinkTarget, setDeepLinkTarget] = useState(null);

  useEffect(() => { saveNotes(notes); }, [notes]);

  const handleAddNote = (note) => setNotes(prev => [...prev, note]);
  const handleUpdateNote = (updated) => setNotes(prev =>
    prev.map(n => n.sessionKey === updated.sessionKey ? updated : n)
  );

  // Deep link: jump from Recommended tab into the correct session in Agenda
  const handleDeepLink = (day, title) => {
    setDeepLinkTarget({ day, title });
    setActiveTab("agenda");
  };

  const tabs = [
    { id: "recommended", label: "For You", icon: "⭐" },
    { id: "agenda",      label: "Agenda",  icon: "📅" },
    { id: "notes",       label: "Notes",   icon: "📋", count: notes.length },
    { id: "readiness",   label: "Mirror",  icon: "🧭" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: SMU.bg, fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", color: SMU.textPrimary }}>
      <div style={{ height: "4px", background: `linear-gradient(90deg, ${SMU.blue}, ${SMU.teal})` }} />

      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "0 16px" }}>

        {/* Header */}
        <div style={{
          padding: "22px 0 18px", borderBottom: `1px solid ${SMU.border}`, marginBottom: "20px",
          display: "flex", alignItems: "flex-start", justifyContent: "space-between"
        }}>
          <div>
            <div style={{ fontSize: "22px", fontWeight: 800, color: SMU.textPrimary, letterSpacing: "-0.02em" }}>
              EmTech AI 2026
            </div>
            <div style={{ fontSize: "12px", color: SMU.textMuted, marginTop: "3px" }}>
              April 21–23 · MIT Campus, Cambridge
            </div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "5px", marginTop: "8px",
              padding: "3px 10px", borderRadius: "20px", background: SMU.blueLight, border: `1px solid ${SMU.border}`
            }}>
              <span style={{ fontSize: "10px" }}>🗓️</span>
              <span style={{ fontSize: "10px", fontWeight: 700, color: SMU.blue, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                Conference Day Assistant
              </span>
            </div>
          </div>
          <div style={{ display: "flex", gap: "5px", paddingTop: "6px" }}>
            {[SMU.blue, SMU.red, SMU.teal].map((c, i) => (
              <div key={i} style={{ width: "8px", height: "8px", borderRadius: "50%", background: c }} />
            ))}
          </div>
        </div>

        {/* Tabs — scrollable row for 4 tabs on mobile */}
        <div style={{
          display: "flex", gap: "4px", marginBottom: "20px",
          background: SMU.surface, padding: "4px", borderRadius: "12px",
          border: `1px solid ${SMU.border}`, boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
          overflowX: "auto"
        }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
              flex: "1 0 auto", padding: "8px 6px", borderRadius: "9px", fontSize: "11px",
              fontWeight: 700, cursor: "pointer", transition: "all 0.2s",
              background: activeTab === t.id ? SMU.blue : "transparent",
              border: "none", color: activeTab === t.id ? "#fff" : SMU.textMuted,
              boxShadow: activeTab === t.id ? `0 2px 8px rgba(53,76,161,0.2)` : "none",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "4px",
              whiteSpace: "nowrap"
            }}>
              <span>{t.icon}</span>
              <span>{t.label}</span>
              {t.count > 0 && (
                <span style={{
                  fontSize: "10px",
                  background: activeTab === t.id ? "rgba(255,255,255,0.25)" : SMU.blue,
                  color: "#fff", borderRadius: "10px", padding: "1px 5px", fontWeight: 700
                }}>{t.count}</span>
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div style={{ paddingBottom: "48px" }}>
          {activeTab === "recommended" && (
            <RecommendedTab
              notes={notes}
              onAddNote={handleAddNote}
              onUpdateNote={handleUpdateNote}
              onDeepLink={handleDeepLink}
            />
          )}
          {activeTab === "agenda" && (
            <AgendaTab
              notes={notes}
              onAddNote={handleAddNote}
              onUpdateNote={handleUpdateNote}
              deepLinkTarget={deepLinkTarget}
              onDeepLinkConsumed={() => setDeepLinkTarget(null)}
            />
          )}
          {activeTab === "notes" && (
            <NotesTab notes={notes} onClear={() => { setNotes([]); saveNotes([]); }} />
          )}
          {activeTab === "readiness" && <ReadinessTab />}
        </div>
      </div>
    </div>
  );
}
