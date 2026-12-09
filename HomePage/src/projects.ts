import dagensDemo from './assets/gifs/Dagens/Dagens.mp4'

export type Project = {
  id: string
  title: string
  summary: string
  overview: string
  role?: string
  highlights?: string[]
  // Why I started the project, shown under "How it started".
  approach?: string
  workflow?: { title: string; description: string }[]
  features?: string[]
  origin?: string
  previewImage?: string
  // Describes what the screenshot shows, for screen readers and image search.
  previewAlt?: string
  detailImages?: { src: string; alt: string }[]
  detailDemos?: { src: string; label: string; caption: string }[]
  // Mobile screenshots (390 × 844 at 2x) shown in a swipeable phone frame.
  phoneScreens?: { src: string; label: string; caption: string }[]
  // A different screen in each app theme, fanned out as phones in place of `previewImage`.
  // `screen` names the page shown and `name` names the theme.
  // `background` is the theme's page color, shown while the screenshot loads.
  themeScreens?: { src: string; screen: string; name: string; background: string; light?: boolean }[]
  detailCaption?: string
  // Short state label shown on the card. Details about real use go in `overview`.
  status?: { text: string; kind: 'in-use' | 'in-progress' }
  // Languages, frameworks, libraries, and services, grouped.
  stack?: { group: string; items: string[] }[]
  liveUrl?: string
  codeUrl?: string
  demoUrl?: string
  featured: boolean
}

// Replace the temporary copy as project material becomes available. Put images
// in public/projects and reference them as /projects/filename.webp.
export const projects: Project[] = [
  {
    id: 'Jern',
    title: 'Jern',
    codeUrl: 'https://github.com/Felixpj8h/W-Tracker',
    demoUrl: 'https://workout.felixjohannessen.no/demo',
    previewImage: '/projects/w-tracker-dashboard.png',
    themeScreens: [
      { src: '/projects/jern-themes/default-dashboard.webp', screen: 'Dashboard', name: 'Default', background: '#111a14' },
      { src: '/projects/jern-themes/midnight-blue-progress.webp', screen: 'Progress', name: 'Midnight Blue', background: '#111722' },
      { src: '/projects/jern-themes/blackberry-activity.webp', screen: 'Activity', name: 'Blackberry', background: '#18141e' },
      { src: '/projects/jern-themes/pastel-pink-calendar.webp', screen: 'Calendar', name: 'Pastel Pink', background: '#fff0f5', light: true },
    ],
    phoneScreens: [
      { src: '/projects/jern-mobile/dashboard.webp', label: 'Dashboard', caption: "This week's bodyweight, volume, sessions, and plan." },
      { src: '/projects/jern-mobile/active-workout.webp', label: 'Active workout', caption: 'Log sets as you train. After you hit every rep target, Jern suggests raising the weight.' },
      { src: '/projects/jern-mobile/coach-chat.webp', label: 'Coach', caption: 'Ask the AI Coach about your training. It answers from your logged data.' },
      { src: '/projects/jern-mobile/coach-change.webp', label: 'Coach suggestion', caption: 'The Coach drafts routine changes, and nothing is applied until you confirm.' },
      { src: '/projects/jern-mobile/progress.webp', label: 'Progress', caption: 'Bodyweight trend and a body map of which muscles you trained.' },
      { src: '/projects/jern-mobile/activity.webp', label: 'Activity', caption: 'A seven-day Health snapshot and upcoming workouts.' },
      { src: '/projects/jern-mobile/routines.webp', label: 'Routines', caption: 'Routines grouped in folders, ready to start or share.' },
      { src: '/projects/jern-mobile/calendar.webp', label: 'Calendar', caption: 'Planned and logged workouts by month, with day labels.' },
      { src: '/projects/jern-mobile/history.webp', label: 'History', caption: 'Every completed session, searchable by workout or exercise.' },
    ],
    summary: 'A workout tracker built around how I train and manage my data.',
    status: { text: 'In use', kind: 'in-use' },
    overview: "Spreadsheets gave me control over my workout data but made logging tedious. Tracking apps were easier to use, but didn't give me the flexibility I wanted without paywalls. I built Jern to make logging simple while keeping the tracker tailored to how I train. You can plan routines on a calendar, log sets with progressive weight suggestions, follow your progress and Google Health data from your Fitbit, and let the AI Coach adjust your plan. Several of my friends now log their workouts with Jern.",
    features: [
      'Log sets with weight, reps, and RPE, plus warm-ups, supersets, drop sets, and a rest timer.',
      'Get weight suggestions, PRs, and estimated 1RM for every exercise.',
      'Organize routines in folders and share them as links.',
      'Plan your week on a drag-and-drop calendar.',
      'See volume and sets per muscle on a body map.',
      'Track bodyweight toward a goal, plus steps, sleep, and HRV from Google Health.',
      'Ask the AI Coach about your training and approve the changes it suggests.',
      'The AI uses TypeSafe Jev to automatically reject out-of-scope prompts.'
    ],
    stack: [
      { group: 'Languages', items: ['TypeScript', 'Python'] },
      { group: 'Frontend', items: ['React', 'Vite', 'PWA'] },
      { group: 'Backend', items: ['FastAPI', 'SQLAlchemy', 'Alembic', 'SQLite'] },
      { group: 'AI & auth', items: ['Gemini API', 'Google OAuth'] },
      { group: 'Deploy', items: ['Docker', 'Nginx', 'Railway'] },
      { group: 'Testing', items: ['Vitest', 'Playwright', 'pytest'] },
    ],
    featured: true,
  },
  {
    id: 'dagenstall',
    title: 'Dagens tall',
    codeUrl: 'https://github.com/Felixpj8h/Dagens',
    previewImage: '/projects/dagenstall.webp',
    previewAlt: "Dagens tall report form, step 1 of 4: fields for the day's budget and earnings",
    detailDemos: [{ src: dagensDemo, label: 'End-of-day report', caption: "Enter the day's results, review the end-of-day report, and copy it to Teams." }],
    stack: [
      { group: 'Languages', items: ['TypeScript', 'Python'] },
      { group: 'Frontend', items: ['React', 'Vite'] },
      { group: 'Backend', items: ['FastAPI'] },
      { group: 'AI & auth', items: ['Gemini API', 'Google OAuth'] },
    ],
    summary: 'An end-of-day report tool for my team at Elkjøp.',
    status: { text: 'In use', kind: 'in-use' },
    overview: 'Dagens tall uses Gemini 3.5 Flash to create a custom end-of-day report for my team at Elkjøp. It uses previous high-quality reports as references, so the AI-written report is well written and easy to read. Because the report has to be written during opening hours, the tool lets the team spend less time writing and more time helping customers.',
    approach: 'I built Dagens tall to make the end-of-day report more standardized and easier to write.',
    workflow: [
      { title: 'Results', description: 'Enter the daily budget and earnings. The app calculates the difference.' },
      { title: 'Top 3', description: 'Add the three top sellers and their results.' },
      { title: 'Extra effort', description: 'Add optional shoutouts for colleagues.' },
      { title: 'ASO and NPS', description: 'Fill in the final figures for the day.' },
      { title: 'End-of-day report', description: 'Review the draft, edit it if needed, and copy it to Teams.' },
    ],
    featured: true,
  },
  {
    id: 'examgen',
    title: 'Examgen',
    codeUrl: 'https://github.com/Felixpj8h/ExamGen',
    previewImage: '/projects/examgen-upload.webp',
    previewAlt: 'Examgen upload screen: add an exam PDF and an optional solutions or syllabus PDF, then generate a mock exam with AI solutions',
    detailImages: [{ src: '/projects/examgen-question.png', alt: 'Examgen practice view: question list and progress on the left, an algorithms question with an answer field and an AI-generated Java solution on the right' }],
    summary: 'Turns old exam PDFs into interactive practice exams with Gemini.',
    status: { text: 'In progress', kind: 'in-progress' },
    overview: 'Examgen turns old exam PDFs into interactive practice exams. Gemini generates a mock exam and practice solutions from the material you upload. You answer each question, track your progress, and compare your answer with the AI solution.',
    approach: 'I started developing the idea of an exam generator when I was studying for my spring exams in 2026. I had run out of exams to use for practice, and creating new exams using just AI gave mixed results. The goal is to create high-quality interactive exams to help with studying.',
    workflow: [
      { title: 'Upload an exam', description: 'Add an exam PDF. A solutions or syllabus PDF is optional.' },
      { title: 'Generate practice questions', description: 'Use Gemini to create a mock exam and AI practice solutions from the uploaded material.' },
      { title: 'Answer the questions', description: 'Choose a question from the list on the left, write an answer, and track your progress.' },
      { title: 'Review the solution', description: 'Reveal the AI answer to compare its explanation and code with your own. It is a practice answer, not an official answer key.' },
    ],
    detailCaption: 'Practice view: questions and progress on the left; the answer field and AI-generated solution on the right.',
    stack: [
      { group: 'Languages', items: ['Python', 'TypeScript'] },
      { group: 'Frontend', items: ['React', 'Tailwind CSS', 'D3.js'] },
      { group: 'Backend', items: ['FastAPI', 'PyMuPDF'] },
      { group: 'AI', items: ['Gemini API'] },
      { group: 'Testing', items: ['pytest'] },
    ],
    featured: true,
  },
]
