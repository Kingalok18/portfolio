import type { Project } from '../types'

export const mergemate: Project = {
  slug: 'mergemate',
  name: 'MergeMate',
  category: 'AI code review for GitHub',
  tagline: 'A pull request reviewer that knows who calls the method you just changed.',
  period: 'Nov – Dec 2026',
  role: 'Personal project',
  overview:
    'MergeMate reviews GitHub pull requests automatically. It parses the whole repository, keeps a map of which method calls which, and uses that map to find code the pull request breaks but never touches. It posts comments and one-click suggestions. It never approves, merges or pushes code.',
  problem:
    'A reviewer that sees only the diff can guess that a new parameter might break something. It cannot say what. The caller that still passes two arguments is in a file the pull request never opened.',
  highlights: [
    'Finds broken callers with a JavaParser call map, not a guess from the model',
    'Masks keys and passwords before any code reaches Gemini',
    'Drops AI findings that do not point to a real changed line',
  ],
  features: [
    'Signs in with GitHub and creates the signed webhook for you',
    'Detects breaking changes by rule: a changed parameter count, or a deleted method that is still called',
    'Posts GitHub suggested changes on the exact line, applied with one click',
    'Detects AWS keys, GitHub tokens, private keys, passwords and .env files',
    'Explains failed GitHub Actions runs in plain English on the pull request',
    'Answers questions about the code, with numbered sources',
  ],
  stack: ['Java 21', 'Spring Boot', 'Spring AI', 'Google Gemini', 'JavaParser', 'Spring Security', 'MySQL', 'React', 'Tailwind CSS'],
  architecture:
    'GitHub sends a signed webhook. The controller checks the signature, answers 202 and hands the work to an asynchronous service. Secrets are masked first. Then the context builder looks up callers in the call map and related code with hybrid search, and Gemini returns a typed result. Every finding has to pass the grounding guard before a comment is posted.',
  diagram: {
    width: 960,
    description:
      'GitHub sends a webhook to the controller. The review passes through secret masking, the context builder, Gemini, the grounding guard and the comment builder, then goes back to GitHub. MySQL holds the call map, code chunks and reviews, which the React dashboard shows.',
    nodes: [
      { id: 'gh', x: 0, y: 20, label: 'GitHub', sub: 'pull request', kind: 'external' },
      { id: 'wh', x: 250, y: 20, label: 'Webhook controller', sub: 'checks HMAC, replies 202' },
      { id: 'sec', x: 500, y: 20, label: 'Secret check', sub: 'detect and mask' },
      { id: 'ctx', x: 750, y: 20, label: 'Context builder', sub: 'callers, hybrid search', kind: 'core' },
      { id: 'ai', x: 750, y: 160, label: 'Gemini', sub: 'typed JSON, Spring AI', kind: 'external' },
      { id: 'guard', x: 500, y: 160, label: 'Grounding guard', sub: 'must match a line', kind: 'core' },
      { id: 'out', x: 250, y: 160, label: 'Risk and comments', sub: 'suggested changes' },
      { id: 'ui', x: 0, y: 300, label: 'React dashboard', sub: 'REST and JWT' },
      { id: 'db', x: 250, y: 300, w: 710, label: 'MySQL', sub: 'call map, code chunks with embeddings, reviews', kind: 'store' },
    ],
    edges: [
      { from: 'gh', to: 'wh' },
      { from: 'wh', to: 'sec', label: 'async' },
      { from: 'sec', to: 'ctx' },
      { from: 'ctx', to: 'ai', sides: 'b-t' },
      { from: 'ai', to: 'guard', sides: 'l-r' },
      { from: 'guard', to: 'out', sides: 'l-r' },
      { from: 'out', to: 'gh', sides: 'l-b', label: 'review' },
      { from: 'out', to: 'db', sides: 'b-t', via: [[355, 262], [605, 262]] },
      { from: 'ui', to: 'db' },
    ],
  },
  dataFlow: [
    {
      title: 'When a user signs in and adds a repository',
      steps: [
        {
          title: 'Sign-in goes through GitHub',
          body: 'GitHub confirms who the user is. The app saves the profile and encrypts the GitHub token before storing it.',
          saved: 'MySQL',
        },
        {
          title: 'A repository is connected',
          body: 'The user must be an admin of it. The app creates a random secret for that repository and adds the webhook on GitHub.',
          saved: 'MySQL',
        },
        {
          title: 'The code is read',
          body: 'When the user builds the knowledge base, a background job fetches up to 300 text and code files. Folders such as node_modules and build are skipped.',
        },
        {
          title: 'The code becomes searchable',
          body: 'Java files are split by class and method, and the app notes which method calls which. Secrets are masked before anything is stored. Only changed code gets new embeddings.',
          saved: 'MySQL',
        },
      ],
    },
    {
      title: 'When a pull request is opened',
      steps: [
        {
          title: 'GitHub notifies the app',
          body: 'The signature is checked against the secret for that repository. A valid request gets a quick reply, and the review runs in the background.',
        },
        {
          title: 'The change is collected',
          body: 'The app fetches the changed files, masks any secrets, and finds the callers and related code.',
        },
        {
          title: 'Gemini reviews it',
          body: 'Each finding is checked against the real files and lines. Findings that do not match are blocked.',
        },
        {
          title: 'The review is posted and saved',
          body: 'Comments go to the pull request, and the review appears on the dashboard. The same commit is not reviewed twice.',
          saved: 'GitHub and MySQL',
        },
      ],
    },
  ],
  decisions: [
    {
      title: 'A rule for breaking changes, not the model',
      body: 'Whether a caller passes the right number of arguments is a fact. The detector compares the call map with the new signature, so the answer is the same every time and names the exact file and line.',
    },
    {
      title: 'MySQL for both halves of search',
      body: 'FULLTEXT handles exact names, and cosine similarity over stored embeddings handles meaning. Reciprocal rank fusion merges the two lists. At this size, a separate vector database would only be one more thing to run.',
    },
    {
      title: 'Reply to GitHub before doing the work',
      body: 'A review takes longer than a webhook should. The controller verifies the signature, returns 202 and lets the review run in the background.',
    },
    {
      title: 'Fakes for GitHub, Gemini and embeddings',
      body: 'Each outside service sits behind an interface with an offline version, so the full flow runs on sample pull requests without an API key.',
    },
  ],
  challenges: [
    {
      title: 'AI comments on lines that did not change',
      body: 'GitHub accepts a suggestion only on a line in the diff. The guard removes findings for unknown files, and moves findings on unchanged lines into the summary.',
    },
    {
      title: 'Rate limits on the free Gemini tier',
      body: 'Indexing a repository sends many embedding requests. They go out in batches, and the client waits up to 60 seconds before it tries again.',
    },
  ],
  results: {
    note: 'Measured on 20 November 2026 with real Gemini calls, on a 55-method sample shop application. The test sets are small.',
    rows: [
      { label: 'Breaking changes where the review named the affected caller', value: '10 of 10', detail: 'Diff-only review: 0 of 10' },
      { label: 'Planted secrets found and masked', value: '10 of 10', detail: 'No false alarms on 5 look-alikes' },
      { label: 'Right source in the top 5, hybrid search', value: '17 of 20', detail: 'Vector search alone: 18 of 20' },
    ],
  },
  limits: [
    'The call map reads Java only.',
    'Method-level chunks did not beat simpler 60-line chunks on the sample repository (17 against 19 of 20).',
    'It runs locally today. The cloud deployment is prepared but not live.',
  ],
  shotNote: 'Captured in the offline demo mode, with the sample shop application that ships with the project.',
  shots: [
    {
      id: 'mergemate/review-breaking',
      alt: 'MergeMate review page showing a breaking change and the caller that was not updated',
      caption: 'A pull request changes a method signature. The review names the caller that still uses the old one.',
    },
    {
      id: 'mergemate/dashboard',
      alt: 'MergeMate dashboard with review counts, risk levels and reviews per week',
      caption: 'Dashboard with review history, risk levels and blocked AI comments.',
    },
    {
      id: 'mergemate/review-secrets',
      alt: 'MergeMate review page listing a leaked AWS key and password with suggested fixes',
      caption: 'Leaked credentials, masked before the AI saw the code, with one-click fixes.',
    },
    {
      id: 'mergemate/builds',
      alt: 'MergeMate build errors page explaining failed builds',
      caption: 'Failed builds, explained from their logs.',
    },
    {
      id: 'mergemate/repositories',
      alt: 'MergeMate repositories page showing an indexed repository',
      caption: 'A connected repository with its knowledge base built.',
    },
  ],
  links: [
    { label: 'Source code', href: 'https://github.com/Kingalok18/merge-mate' },
    { label: 'Demo repository', href: 'https://github.com/Kingalok18/the-mergemate-demo' },
  ],
  resume: [
    'Built a GitHub pull request reviewer that uses the whole repository, not only the diff, to find breaking changes.',
    'Parsed Java code with JavaParser into a call map, so a changed method signature is checked against its callers.',
    'Combined MySQL full-text and embedding search, and passed the results to Gemini through Spring AI with typed output.',
    'Added a grounding guard that removes AI findings without a real changed line, and masked secrets before AI calls.',
  ],
}
