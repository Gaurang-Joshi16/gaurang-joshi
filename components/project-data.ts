export const githubProfile = 'https://github.com/Gaurang-Joshi16';

export type Project = {
  slug: string; title: string; category: string; subtitle: string;
  summary: string; overview: string; journey: [string, string][]; features: string[]; tech: string[];
  image: string; imageAlt: string; github?: string; demo?: string;
  figures?: { image: string; caption: string; alt: string }[];
};

export const projects: Project[] = [
  {
    slug: 'dotwise', title: 'DotWise', category: 'AI assistive adaptive learning', subtitle: 'An offline Braille tutor',
    summary: 'Six tactile keys let a learner practice Braille by touch. The kit listens for recurring mistakes and chooses what to practice next.',
    overview: 'A missed dot can change a whole letter. DotWise keeps track of which dots, pairs and characters each learner confuses. Its rule-based adaptive engine uses that local history to select exercises and adjust spoken guidance, so learners can practice independently without an internet connection.',
    journey: [
      ['Enter a character', 'The learner presses a combination of six tactile keys. A Braille mapping translates the pattern into a character.'],
      ['Hear the correction', 'In guided practice, the kit checks the response against the prompt and gives immediate audio feedback. It records the error in the learner’s own profile.'],
      ['Revisit weak patterns', 'The engine prioritizes low-confidence characters. In test mode it revisits those patterns with the guidance turned off.'],
    ],
    features: ['Six-dot tactile input and audio feedback', 'Individual learning profiles stored on the kit', 'Adaptive practice and unguided assessment'],
    tech: ['Raspberry Pi', 'Python', 'GPIO'], image: '/studio/dotwise-cover.webp',
    imageAlt: 'Concept illustration of a six-key Braille trainer beside an embossed practice strip',
    figures: [{ image: '/studio/dotwise-architecture.webp', alt: 'System diagram connecting biometric and Braille inputs to Raspberry Pi processing, local storage and learner feedback', caption: 'The system architecture from the DotWise project poster.' }],
  },
  {
    slug: 'industry-pro', title: 'Industry PRO', category: 'Manufacturing operations', subtitle: 'Textile production and roll traceability',
    summary: 'Follow a buyer’s order from a batch of yarn to an inspected roll of fabric ready for dispatch.',
    overview: 'On a mill floor, the yarn receipt, shift log and inspection slip can each tell a different part of the same story. The Everest Textile Mills design connects them through batch, order and roll IDs. A supervisor can trace a roll back to its inputs and see why it passed inspection or went back for rework.',
    journey: [
      ['Reserve the yarn', 'Record an incoming batch, check the available quantity and reserve material against a buyer order.'],
      ['Trace the roll', 'Record machine and shift output through production. Each finished roll gets its own identity and inspection history.'],
      ['Release the shipment', 'The dispatch workflow checks inspection status and available quantities. Accepted rolls can be allocated to a shipment, while rejected or quarantined rolls stay out of it.'],
    ],
    features: ['Batch-to-roll traceability', 'Inspection, rework and dispatch controls', 'Planned versus actual order costing'],
    tech: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'], image: '/studio/textile-cover.webp',
    imageAlt: 'Indigo yarn feeding through a loom into a tagged roll of woven fabric',
    github: githubProfile + '/textile-manufacturing-management-system',
  },
  {
    slug: 'career-ai', title: 'CareerAI', category: 'AI career guidance', subtitle: 'Career paths and résumé generation',
    summary: 'Build a résumé, compare it with a job description and turn the missing skills into a preparation plan.',
    overview: 'CareerAI brings résumé writing and placement preparation into one workspace. Students can build a résumé or upload an existing one, review how an applicant tracking system might read it, and compare it with a specific role. LinkedIn and GitHub profile analysis adds context to the résumé review.',
    journey: [
      ['Build a résumé', 'Enter education, projects and experience in the builder, or upload an existing document for review. Export the finished résumé as a PDF.'],
      ['Compare with a role', 'The analyzer checks structure, formatting and keywords. The job-description matcher shows which skills appear in the résumé and which are missing.'],
      ['Plan the next step', 'Career recommendations connect the skill gaps with project ideas and interview practice. A readiness dashboard brings the results together.'],
    ],
    features: ['Résumé builder and ATS feedback', 'Job-description matching and skill gaps', 'LinkedIn and GitHub profile analysis'],
    tech: ['React', 'Node.js', 'MongoDB', 'NLP'], image: '/studio/career-cover.webp',
    imageAlt: 'Concept artwork pairing a résumé with a job description and highlighting matching skills',
    github: githubProfile + '/AIResumeGenerator',
  },
  {
    slug: 'customer-care-agent', title: 'AI Customer Care Agent', category: 'AI workflow automation', subtitle: 'Policy-based support with human handoff',
    summary: 'Two n8n workflows connect a customer’s question to a written policy or to a person who can help.',
    overview: 'A refund or shipping answer needs to reflect the company’s own rules. The first workflow sends incoming text to a FastAPI service that finds relevant policy passages in ChromaDB and uses them to compose a reply. If the evidence is insufficient or the customer asks for a person, the workflow records the handoff. A second workflow checks the queue and emails human support.',
    journey: [
      ['Find the policy', 'The backend classifies the request and uses Gemini embeddings to retrieve relevant passages from the indexed policy documents.'],
      ['Reply or hand off', 'A Groq-hosted model drafts a reply from the retrieved text. Requests that need a person are recorded in Supabase with their reason and priority.'],
      ['Notify support', 'A scheduled n8n workflow checks pending escalations and sends a Gmail notification so the support team can follow up.'],
    ],
    features: ['Policy retrieval with ChromaDB', 'Explicit human requests and evidence-based handoff', 'Persistent escalation queue and email notifications'],
    tech: ['n8n', 'FastAPI', 'ChromaDB', 'Supabase'], image: '/studio/support-cover.webp',
    imageAlt: 'A customer message and policy documents connected to a reply and a human support headset',
  },
  {
    slug: 'ai-surveillance', title: 'Low-Light IoT Surveillance', category: 'IoT security', subtitle: 'Motion-triggered night-vision monitoring',
    summary: 'An edge-processed motion detection system with night vision and instant Telegram alerts.',
    overview: 'A Raspberry Pi connects a PIR motion sensor to a night vision camera. Processing happens on the device so a detected movement can trigger a notification with minimal delay.',
    journey: [
      ['Sense movement', 'A PIR sensor detects motion at the installation.'],
      ['Monitor locally', 'The Raspberry Pi handles the signal alongside a camera capable of night monitoring.'],
      ['Notify', 'Telegram delivers an alert so the recipient can respond.'],
    ],
    features: ['PIR motion detection', 'Night vision monitoring', 'Telegram notifications'],
    tech: ['Raspberry Pi', 'Python', 'Telegram API', 'IoT'], image: '/studio/surveillance-camera.webp',
    imageAlt: 'The prototype’s purple camera dome mounted above the PIR sensor on its black enclosure',
    figures: [
      { image: '/studio/surveillance-bench.webp', alt: 'Camera dome, ribbon cable, Raspberry Pi and sensor wired together on the workbench', caption: 'Bench prototype with the camera, Raspberry Pi and sensor wiring exposed.' },
      { image: '/studio/surveillance-front.webp', alt: 'Front view of the assembled camera enclosure and motion sensor', caption: 'Assembled enclosure with the camera above the front-facing motion sensor.' },
    ],
  },
];
