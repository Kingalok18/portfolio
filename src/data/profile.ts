export const profile = {
  name: 'Alok Kumar Choubey',
  shortName: 'Alok Choubey',
  title: 'Software engineer, backend and distributed systems',
  location: 'Pune, India',
  email: 'alokchoubey152@gmail.com',
  // Shown only on the /resume page. Set to '' to hide it.
  phone: '+91 9304408636',
  github: 'https://github.com/Kingalok18',
  linkedin: 'https://www.linkedin.com/in/alok-choubey-17a28728a',
  intro:
    'I build Java and Spring Boot systems that stay responsive when the work behind them is slow, and AI tools that check their evidence before they answer. I’m a final-year computer engineering student at Army Institute of Technology, Pune.',
}

export const about = {
  heading: 'Hi, I’m Alok. I like the part of an app you never see.',
  facts: [
    { label: 'Studying', value: 'Computer engineering, final year' },
    { label: 'At', value: 'Army Institute of Technology, Pune' },
    { label: 'Go-to tools', value: 'Java and Spring Boot' },
    { label: 'For practice', value: '700+ problems on LeetCode and Codeforces' },
  ],
  paragraphs: [
    'Most of what I build starts with Java and Spring Boot. The screens matter, but what pulls me in is everything behind them: how services talk to each other, and what happens when one of them is slow.',
    'DailyStride is a good example. It’s a fitness app that gives you AI coaching, and AI takes time to answer. Nobody wants to stare at a loading screen after a run, so the app saves your workout straight away and the advice shows up when it’s ready.',
    'I use AI in a lot of my projects, but I don’t just take its word for it. MergeMate checks each review comment against the code that actually changed. ClaimGraph goes back to the paper to find the quote. And when Tallyline can’t find an answer in the documents, it says so.',
    'Not everything here works perfectly, and I’d rather you hear that from me. Every project page lists what still needs work.',
  ],
}

export const education = [
  {
    school: 'Army Institute of Technology, Pune',
    degree: 'Bachelor of Engineering, Computer Engineering',
    period: 'August 2023 – present',
    score: 'CGPA 9.27',
  },
  {
    school: 'Army Public School, Ranchi',
    degree: 'Higher Secondary Examination, CBSE',
    period: 'April 2021 – June 2022',
    score: '92.2%',
  },
  {
    school: 'Army Public School, Ranchi',
    degree: 'Matriculation, CBSE',
    period: 'April 2019 – March 2020',
    score: '88%',
  },
]

export const achievements = [
  {
    title: '5th of 500+ teams, IIITK Hackathon 2025',
    detail: 'Placed in the top 1% with an encrypted chat application.',
  },
  {
    title: '700+ problems solved on Codeforces and LeetCode',
    detail: 'Reached the Pupil title on Codeforces, with a peak rating of 1223.',
  },
  {
    title: 'Round 2, Adobe India Hackathon',
    detail: 'Advanced past the first round of the national-level contest.',
  },
]

export interface Milestone {
  when: string
  what: string
  detail: string
  project?: string
}

// Newest first. Project dates are the ones on the resume.
export const journey: Milestone[] = [
  { when: 'Final year, 2026', what: 'DPV-Doc', detail: 'Final-year team project on document forgery detection. I work on the datasets and attack samples.', project: 'dpv-doc' },
  { when: 'Nov – Dec 2026', what: 'MergeMate', detail: 'AI code reviewer for GitHub that reads the whole repository, not only the diff.', project: 'mergemate' },
  { when: 'Oct – Nov 2026', what: 'BreathAhead', detail: 'Team project: smoke warnings for Delhi-NCR from satellite fire data and wind forecasts.', project: 'breathahead' },
  { when: 'Aug – Oct 2026', what: 'ClaimGraph', detail: 'Local research assistant that maps agreeing and conflicting findings.', project: 'claimgraph' },
  { when: 'Jun – Jul 2026', what: 'Tallyline', detail: 'Insurance case review with retrieval and checked citations.', project: 'tallyline' },
  { when: 'Jan – Mar 2026', what: 'DailyStride', detail: 'Fitness platform with six services, a message queue and two databases.', project: 'dailystride' },
  { when: '2025', what: 'IIITK Hackathon', detail: '5th of 500+ teams with an encrypted chat application.' },
  { when: 'August 2023', what: 'Army Institute of Technology, Pune', detail: 'Started a Bachelor of Engineering in Computer Engineering.' },
  { when: 'June 2022', what: 'Army Public School, Ranchi', detail: 'Finished higher secondary (CBSE) with 92.2%.' },
]
