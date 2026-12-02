import dagensDemo from './assets/gifs/Dagens/Dagens.mp4'

export type Project = {
  id: string
  title: string
  summary: string
  overview: string
  role?: string
  highlights?: string[]
  workflow?: { title: string; description: string }[]
  features?: string[]
  origin?: string
  previewImage?: string
  detailImages?: string[]
  detailDemos?: { src: string; label: string; caption: string }[]
  // Mobile screenshots (390 × 844 at 2x) shown in a swipeable phone frame.
  phoneScreens?: { src: string; label: string; caption: string }[]
|  // A different screen in each app theme, fanned out as phones in place of `previewImage`.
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
      { src: '/projects/jern-mobile/dashboard.webp', label: 'Dashboard', caption: 'This week’s bodyweight, volume, sessions, and plan at a glance.' },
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
    overview: 'Jern combines my interests in weightlifting and web development. Spreadsheets gave me control over my workout data but made logging tedious, tracking apps were easier to use, but didn’t give me the flexibility I wanted without paywalls. I built Jern to make logging simple while keeping the tracker tailored to how I train. It now covers the full training loop: plan routines on a calendar, log sets with progressive weight suggestions, follow your progress and Google Health data from your fitbit, and let the AI Coach adjust your plan. It has since become the go-to workout tracker for some of my friends.',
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
    previewImage: '/projects/dagenstall.png',
    detailDemos: [{ src: dagensDemo, label: 'Closing report', caption: 'Enter the day’s results, review the closing report, and copy it to Teams.' }],
    stack: [
      { group: 'Languages', items: ['TypeScript', 'Python'] },
      { group: 'Frontend', items: ['React', 'Vite'] },
      { group: 'Backend', items: ['FastAPI'] },
      { group: 'AI & auth', items: ['Gemini API', 'Google OAuth'] },
    ],
    summary: 'A daily closing report tool for my team at Elkjøp.',
    status: { text: 'In use', kind: 'in-use' },
    overview: 'Dagens tall turns the numbers and highlights from a workday into a closing report the team can review and share. My colleagues at Elkjøp use it every day.',
    workflow: [
      { title: 'Results', description: 'Enter the daily budget and earnings. The app calculates the difference.' },
      { title: 'Top 3', description: 'Add the three top sellers and their results.' },
      { title: 'Extra effort', description: 'Add optional shoutouts for colleagues.' },
      { title: 'ASO and NPS', description: 'Fill in the final figures for the day.' },
      { title: 'Closing report', description: 'Review the draft, edit it if needed, and copy it to Teams.' },
    ],
    origin: 'I built it for my job at Elkjøp, and to keep practising Python alongside my courses at UiB.',
    featured: true,
  },
  {
    id: 'examgen',
    title: 'Examgen',
    codeUrl: 'https://github.com/Felixpj8h/ExamGen',
    previewImage: '/projects/examgen-upload.png',
    detailImages: ['/projects/examgen-question.png'],
    summary: 'Turns old exam PDFs into interactive practice exams with Gemini.',
    status: { text: 'In progress', kind: 'in-progress' },
    overview: 'Examgen turns old exam PDFs into interactive practice exams. Gemini generates a mock exam and practice solutions from the material you upload. You answer each question, track your progress, and compare your answer with the AI solution.',
    workflow: [
      { title: 'Upload an exam', description: 'Add an exam PDF. A solutions or syllabus PDF is optional.' },
      { title: 'Generate practice questions', description: 'Use Gemini to create a mock exam and AI practice solutions from the uploaded material.' },
      { title: 'Answer the questions', description: 'Choose a question from the list on the left, write an answer, and track your progress.' },
      { title: 'Review the solution', description: 'Reveal the AI answer to compare its explanation and code with your own. It is a practice answer, not an official answer key.' },
    ],
    origin: 'I started Examgen to learn how to build AI workflows. It’s still in progress, but the full flow already works: upload an exam, generate questions, answer them, and review the solutions.',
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
