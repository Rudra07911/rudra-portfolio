// Project data rendered by the Projects component.
// detailsLink points to a React Router route for the full project detail page.
const projects = [
  {
    id: 1,
    slug: 'appguardia',
    title: 'AppGuardia',
    description:
      'A parental control application built for Android. Allows parents to manage screen time, set app usage limits, receive uninstall alerts, approve time extension requests, and monitor activity in real time.',
    tech: ['Android', 'Kotlin', 'Firebase', 'Supabase'],
    isPrivate: true,
    detailsLink: '/projects/appguardia',
  },
  {
    id: 2,
    slug: 'sih-ai',
    title: 'SIH AI Prototype',
    description:
      'Prototype developed for Smart India Hackathon. Identifies hand-drawn Kolam patterns, extracts the dot-grid structure, skeletonizes the drawing, and digitally recreates it with animated rendering.',
    tech: ['Python', 'OpenCV', 'NumPy', 'Matplotlib'],
    isPrivate: true,
    detailsLink: '/projects/sih-ai',
  },
  {
    id: 3,
    slug: 'portfolio',
    title: 'This Portfolio',
    description:
      'A personal developer portfolio built with React and Tailwind CSS. Features responsive design, reusable components, smooth animations, dark/light mode, and React Router for project detail pages.',
    tech: ['React', 'Tailwind CSS', 'Vite', 'React Router'],
    isPrivate: false,
    detailsLink: '/projects/portfolio',
  },
]

export default projects
