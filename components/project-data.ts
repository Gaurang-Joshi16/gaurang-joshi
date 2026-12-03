export const githubProfile = 'https://github.com/Gaurang-joshi16';

export type Project = {
  slug: string; title: string; category: string; subtitle: string;
  summary: string; overview: string; journey: string[][]; features: string[]; tech: string[];
  image: string; github?: string; demo?: string;
};

export const projects: Project[] = [
  {
    slug: 'dotwise', title: 'DotWise', category: 'Assistive technology', subtitle: 'Braille trainer kit',
    summary: 'An offline Braille trainer that listens to each attempt and gives learners immediate audio feedback.',
    overview: 'A learner can practice independently with the kit. It analyses errors, tracks progress and adapts the learning path, with all feedback available offline.',
    journey: [["Practice","A learner works through a Braille exercise on the kit."],["Listen","Audio feedback makes each result available without a visual display."],["Adapt","Recorded errors and progress inform the next exercise."]],
    features: ['Real-time audio feedback', 'Error analysis and correction', 'Personalized practice and progress tracking'],
    tech: ['Raspberry Pi', 'Python', 'GPIO', 'IoT'], image: '/studio/dotwise.jpg',
  },
  {
    slug: 'industry-pro', title: 'Industry PRO', category: 'Enterprise software', subtitle: 'Enterprise management system',
    summary: 'A shared dashboard for inventory, employee analytics and day-to-day operations.',
    overview: 'The dashboard brings product inventory, employee tracking and workflow automation into one workspace. Supabase keeps operational data up to date as changes come in.',
    journey: [["Track stock","Inventory changes feed into a shared view of products and current stock."],["Coordinate work","Staff follow operations and recurring workflows in the same dashboard."],["Review activity","Employee analytics bring team information alongside inventory data."]],
    features: ['Real-time inventory tracking', 'Employee analytics', 'Workflow automation'],
    tech: ['HTML', 'CSS', 'JavaScript', 'Supabase'], image: '/studio/industry-pro.jpg',
    github: githubProfile + '/ims_flask_supabase',
  },
  {
    slug: 'escape-hawkins', title: 'Escape Hawkins', category: 'Event platform', subtitle: 'Multiplayer escape room',
    summary: 'A live escape room where teams solve interactive puzzles and follow a shared leaderboard.',
    overview: 'The event platform connects team sign-in, puzzle challenges and live rankings. Players can see how their team is doing as the event unfolds.',
    journey: [["Join a team","Authentication connects each group to its event session."],["Solve a puzzle","Interactive challenges give the group a shared objective during the event."],["Follow the rankings","The leaderboard reflects progress as teams work through the room."]],
    features: ['Interactive puzzle challenges', 'Secure team authentication', 'Real-time leaderboard'],
    tech: ['React', 'JavaScript', 'Supabase'], image: '/studio/escape-hawkins.jpg',
    github: githubProfile + '/escape-hawkins', demo: 'https://escape-hawkins.vercel.app',
  },
  {
    slug: 'clubspark', title: 'Clubspark', category: 'Campus platform', subtitle: 'Club management system',
    summary: 'One place for students, faculty and administrators to manage campus clubs, memberships and events.',
    overview: 'Role-based dashboards give each group access to the tools it needs. The platform supports multiple clubs through a shared database and a multi-tenant architecture.',
    journey: [["Set up a club","Administrators organize clubs and manage access."],["Coordinate events","Faculty and club organizers manage event information within the shared platform."],["Take part","Students can manage memberships and register for campus events."]],
    features: ['Role-based dashboards', 'Event and membership management', 'Multi-tenant architecture'],
    tech: ['React', 'PostgreSQL', 'Redis'], image: '/studio/clubspark.jpg',
  },
  {
    slug: 'ai-surveillance', title: 'AI Surveillance', category: 'Embedded systems', subtitle: 'Night vision monitoring',
    summary: 'An edge-processed motion detection system with night vision and instant Telegram alerts.',
    overview: 'A Raspberry Pi connects a PIR motion sensor to a night vision camera. Processing happens on the device so a detected movement can trigger a notification with minimal delay.',
    journey: [["Sense movement","A PIR sensor detects motion at the installation."],["Monitor locally","The Raspberry Pi handles the signal alongside a camera capable of night monitoring."],["Notify","Telegram delivers an alert so the recipient can respond."]],
    features: ['PIR motion detection', 'Night vision monitoring', 'Telegram notifications'],
    tech: ['Raspberry Pi', 'Python', 'Telegram API', 'IoT'], image: '/studio/ai-surveillance.jpg',
  },
];
