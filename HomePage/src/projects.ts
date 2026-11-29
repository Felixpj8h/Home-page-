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
  detailCaption?: string
  languages: { name: string; percent: number; color: string }[]
  // Frameworks, libraries, and services. Languages are already in `languages`.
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
    phoneScreens: [
      { src: '/projects/jern-mobile/dashboard.webp', label: 'Dashboard', caption: 'This week’s bodyweight, volume, sessions, and plan at a glance.' },
      { src: '/projects/jern-mobile/coach-chat.webp', label: 'Coach', caption: 'Ask the AI Coach about your training. It answers from your logged data.' },
      { src: '/projects/jern-mobile/coach-change.webp', label: 'Coach suggestion', caption: 'The Coach drafts routine changes, and nothing is applied until you confirm.' },
      { src: '/projects/jern-mobile/progress.webp', label: 'Progress', caption: 'Bodyweight trend and a body map of which muscles you trained.' },
      { src: '/projects/jern-mobile/activity.webp', label: 'Activity', caption: 'A seven-day Health snapshot and upcoming workouts.' },
      { src: '/projects/jern-mobile/routines.webp', label: 'Routines', caption: 'Routines grouped in folders, ready to start or share.' },
      { src: '/projects/jern-mobile/calendar.webp', label: 'Calendar', caption: 'Planned and logged workouts by month, with day labels.' },
      { src: '/projects/jern-mobile/history.webp', label: 'History', caption: 'Every completed session, searchable by workout or exercise.' },
    ],
    summary: 'A workout tracker built around how I train and manage my data.',
    overview: 'Jern combines my interests in weightlifting and web development. Spreadsheets gave me control over my workout data but made logging tedious, tracking apps were easier to use, but didn’t give me the flexibility I wanted without paywalls. I built Jern to make logging simple while keeping the tracker tailored to how I train. It now covers the full training loop: plan routines on a calendar, log sets with weight suggestions, follow your progress and Google Health data, and let the AI Coach adjust your plan.',
    features: [
      'Log sets with weight, reps, and RPE, plus warm-ups, supersets, drop sets, and a rest timer.',
      'Get weight suggestions, PRs, and estimated 1RM for every exercise.',
      'Organize routines in folders and share them as links.',
      'Plan your week on a drag-and-drop calendar.',
      'See volume and sets per muscle on a body map.',
      'Track bodyweight toward a goal, plus steps, sleep, and HRV from Google Health.',
      'Ask the AI Coach about your training and approve the changes it suggests.',
      'Install it on your phone like a native app.',
    ],
    languages: [
      { name: 'TypeScript', percent: 42.9, color: '#4b80c8' },
      { name: 'Python', percent: 39.3, color: '#4a78a8' },
      { name: 'CSS', percent: 15.8, color: '#713fa3' },
      { name: 'PowerShell', percent: 1.3, color: '#4f7f9e' },
      { name: 'HTML', percent: 0.3, color: '#e35d3e' },
      { name: 'Dockerfile', percent: 0.3, color: '#386b7a' },
      { name: 'Mako', percent: 0.1, color: '#a08a7d' },
    ],
    stack: [
      { group: 'Frontend', items: ['React', 'Vite', 'PWA'] },
      { group: 'Backend', items: ['FastAPI', 'SQLAlchemy', 'Alembic', 'SQLite'] },
      { group: 'AI & auth', items: ['Gemini API', 'Google OAuth'] },
      { group: 'Deploy', items: ['Docker', 'Nginx', 'Railway'] },
      { group: 'Testing', items: ['Vitest', 'Playwright', 'pytest'] },
    ],
    featured: true,
  },
  {
    id: 'examgen',
    title: 'Examgen',
    codeUrl: 'https://github.com/Felixpj8h/ExamGen',
    previewImage: '/projects/examgen-upload.png',
    detailImages: ['/projects/examgen-question.png'],
    summary: 'A Gemini-powered tool for creating interactive practice exams.',
    overview: 'Examgen is a passion project that uses Gemini to create interactive practice exams. Users can enter their answers and view AI-generated solutions.',
    workflow: [
      { title: 'Upload an exam', description: 'Add an exam PDF. A solutions or syllabus PDF is optional.' },
      { title: 'Generate practice questions', description: 'Use Gemini to create a mock exam and AI practice solutions from the uploaded material.' },
      { title: 'Answer the questions', description: 'Choose a question from the list on the left, write an answer, and track your progress.' },
      { title: 'Review the solution', description: 'Reveal the AI answer to compare its explanation and code with your own. It is a practice answer, not an official answer key.' },
    ],
    origin: 'I started it to learn how to build AI workflows. It’s still unfinished because of the time involved, but I plan to complete it.',
    detailCaption: 'Practice view: questions and progress on the left; the answer field and AI-generated solution on the right.',
    languages: [
      { name: 'HTML', percent: 54.8, color: '#e35d3e' },
      { name: 'Python', percent: 30.9, color: '#4a78a8' },
      { name: 'TypeScript', percent: 11.5, color: '#4b80c8' },
      { name: 'CSS', percent: 2.5, color: '#713fa3' },
      { name: 'JavaScript', percent: 0.3, color: '#e2c64f' },
    ],
    stack: [
      { group: 'Frontend', items: ['React', 'Tailwind CSS', 'D3.js'] },
      { group: 'Backend', items: ['FastAPI', 'PyMuPDF'] },
      { group: 'AI', items: ['Gemini API'] },
      { group: 'Testing', items: ['pytest'] },
    ],
    featured: true,
  },
  {
    id: 'dagenstall',
    title: 'Dagens tall',
    codeUrl: 'https://github.com/Felixpj8h/Dagens',
    previewImage: '/projects/dagenstall.png',
    detailDemos: [{ src: dagensDemo, label: 'Closing report', caption: 'Enter the day’s results, review the closing report, and copy it to Teams.' }],
    languages: [
      { name: 'TypeScript', percent: 65.7, color: '#4b80c8' },
      { name: 'Python', percent: 31.8, color: '#4a78a8' },
      { name: 'CSS', percent: 1.8, color: '#713fa3' },
      { name: 'HTML', percent: 0.7, color: '#e35d3e' },
    ],
    stack: [
      { group: 'Frontend', items: ['React', 'Vite'] },
      { group: 'Backend', items: ['FastAPI'] },
      { group: 'AI & auth', items: ['Gemini API', 'Google OAuth'] },
    ],
    summary: '',
    overview: 'Dagens tall turns the numbers and highlights from a workday into a closing report I can review and share with my team.',
    workflow: [
      { title: 'Results', description: 'Enter the daily budget and earnings. The app calculates the difference.' },
      { title: 'Top 3', description: 'Add the three top sellers and their results.' },
      { title: 'Extra effort', description: 'Add optional shoutouts for colleagues.' },
      { title: 'ASO and NPS', description: 'Fill in the final figures for the day.' },
      { title: 'Closing report', description: 'Review the draft, edit it if needed, and copy it to Teams.' },
    ],
    origin: 'I built this for my work at a Norwegian electronics store and to keep practising Python while taking courses at UiB.',
    featured: false,
  },
]
