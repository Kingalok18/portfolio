import type { Project } from '../types'

export const tallyline: Project = {
  slug: 'tallyline',
  name: 'Tallyline',
  category: 'Insurance fraud investigation with RAG',
  tagline: 'Every sentence in the case note has a source you can open.',
  period: 'Jun – Jul 2026',
  role: 'Personal project',
  overview:
    'Tallyline helps an insurance investigator work through a case. It checks whether the loss is covered, which warning signs appear, whether the documents agree with each other, and which past cases look similar. Each answer links to the passage it came from.',
  problem:
    'A claim arrives as a statement, an assessment, an invoice and a police report. The useful signal is often a small mismatch between two of them, and an investigator cannot act on an AI summary that does not show its evidence.',
  highlights: [
    'Four checks per case, each backed by retrieved passages',
    'A citation verifier removes sentences it cannot support',
    'Says “Not found in the documents” instead of guessing',
  ],
  features: [
    'Checks coverage against the policy wording',
    'Finds warning signs from a guide, quoting the line in the case',
    'Compares documents for mismatched dates, items, totals and details',
    'Suggests similar past cases and how they ended',
    'Scores risk with visible weights and reasons',
    'Supports new insurance types through configuration, not code',
  ],
  stack: ['Python', 'LlamaIndex', 'Ollama', 'Qwen2.5-3B', 'ChromaDB', 'Transformers', 'scikit-learn', 'FastAPI', 'HTMX', 'SQLite'],
  architecture:
    'Documents are split into passages and stored in three ChromaDB indexes: knowledge, case documents and past cases. Each check runs its own search, and a cross-encoder reranks the results. The local model answers from those passages only. A verifier then removes any sentence without a valid citation.',
  diagram: {
    width: 960,
    description:
      'Policy wording and warning signs, case documents and past cases are stored in three ChromaDB indexes. Retrieval with a cross-encoder reranker feeds the case checks. The checks feed the risk score, together with a scikit-learn model, and a note that passes through the citation verifier.',
    nodes: [
      { id: 'k', x: 0, y: 20, label: 'Knowledge', sub: 'policy, warning signs', kind: 'store' },
      { id: 'c', x: 0, y: 130, label: 'Case documents', sub: 'statement, invoice', kind: 'store' },
      { id: 'p', x: 0, y: 240, label: 'Past cases', sub: 'with outcomes', kind: 'store' },
      { id: 'r', x: 250, y: 130, label: 'Search and rerank', sub: 'LlamaIndex' },
      { id: 'ch', x: 500, y: 130, label: 'Case checks', sub: 'coverage, mismatches', kind: 'core' },
      { id: 'ml', x: 500, y: 240, label: 'Risk model', sub: 'vehicle cases only' },
      { id: 'v', x: 750, y: 20, label: 'Citation verifier', sub: 'cuts unsupported text', kind: 'core' },
      { id: 's', x: 750, y: 240, label: 'Risk score', sub: 'weights are shown' },
    ],
    edges: [
      { from: 'k', to: 'r' },
      { from: 'c', to: 'r' },
      { from: 'p', to: 'r' },
      { from: 'r', to: 'ch' },
      { from: 'ch', to: 'v' },
      { from: 'ch', to: 's' },
      { from: 'ml', to: 's' },
    ],
  },
  dataFlow: [
    {
      title: 'When a user registers a case',
      steps: [
        {
          title: 'The form is filled in',
          body: 'The user enters the insurance type, policy number, dates, amount and provider, then attaches the documents. Only the statement is required.',
        },
        {
          title: 'Everything is checked first',
          body: 'Dates, amount and case ID must be valid. Files can be PDF, Markdown or text, up to 30 MB, and must contain readable text. If something is wrong, the form comes back with what the user typed.',
        },
        {
          title: 'The case is saved',
          body: 'The text of each document goes into the case folder, and the case details go into the database.',
          saved: 'Case folder and SQLite',
        },
        {
          title: 'Documents are indexed',
          body: 'The text is split into passages and turned into embeddings, so it can be searched. If any step fails, the whole case is removed again.',
          saved: 'ChromaDB and SQLite',
        },
      ],
    },
    {
      title: 'When the user runs the analysis',
      steps: [
        {
          title: 'Facts are read from each document',
          body: 'A background job sends the documents to the local model, and the page shows which step is running.',
        },
        {
          title: 'The checks run in order',
          body: 'The app compares the documents, then checks the policy wording, the warning signs and similar past cases. A risk score follows from the results.',
        },
        {
          title: 'The note is written and verified',
          body: 'Any sentence without a valid source is removed, and so is one whose numbers are not in that source.',
        },
        {
          title: 'The user decides',
          body: 'The user can pay, ask for documents, investigate or reject. The decision is saved with a comment.',
          saved: 'SQLite',
        },
      ],
    },
  ],
  decisions: [
    {
      title: 'Not finding an answer is a valid result',
      body: 'A relevance threshold and a citation check run on every question. If nothing in the case supports an answer, the reply says so.',
    },
    {
      title: 'The risk score shows its working',
      body: 'The score adds a trained model, document mismatches, warning signs and similar cases with fixed weights. The investigator sees each part.',
    },
    {
      title: 'Configuration for each insurance type',
      body: 'Labels, terms and document names live in YAML. Vehicle, health and property cases run on the same code.',
    },
  ],
  challenges: [
    {
      title: 'A small model that misreads exclusions',
      body: 'Coverage decisions began at 46% accuracy on the sample cases. A rule that corrects wrong “excluded” verdicts raised it to 78%. It is still the weakest part.',
    },
    {
      title: 'No public case files',
      body: 'Real claim documents are private. The sample documents are generated with known problems planted in them, which also provides an answer key for testing.',
    },
  ],
  results: {
    note: 'Measured on 50 synthetic cases with planted problems. These figures show that the method works on sample data, not how it would do on real claims. The risk model uses a real vehicle insurance dataset.',
    rows: [
      { label: 'Planted document mismatches found', value: '16 of 16', detail: 'No false positives' },
      { label: 'Unanswerable questions correctly refused', value: '50 of 50' },
      { label: 'Coverage decision accuracy', value: '78%', detail: 'n = 50, tuned on the same cases' },
      { label: 'Risk model ROC-AUC, random forest', value: '0.83', detail: 'n = 15,345, 5-fold' },
    ],
  },
  limits: [
    'The coverage rule was refined on the same 50 cases, so 78% is optimistic.',
    'Scanned PDFs are rejected because there is no OCR.',
    'Analysing one case takes a few minutes on a CPU.',
  ],
  shotNote: 'All cases, names and policies on these screens are synthetic sample data.',
  shots: [
    {
      id: 'tallyline/case',
      alt: 'Tallyline case page with documents, a cited note, coverage and warning signs',
      caption: 'A case: source documents on the left, the cited note and checks in the middle, questions on the right.',
    },
    { id: 'tallyline/passage', alt: 'Tallyline side panel showing the passage behind a citation', caption: 'A citation opens the exact passage behind it.' },
    { id: 'tallyline/cases', alt: 'Tallyline list of cases with risk levels', caption: 'Case list with risk levels.' },
    { id: 'tallyline/past-case', alt: 'Tallyline page for a similar past case', caption: 'A similar past case and how it ended.' },
    { id: 'tallyline/knowledge', alt: 'Tallyline knowledge page with policy and warning sign documents', caption: 'Policy wording and warning-sign guides.' },
  ],
  links: [{ label: 'Source code', href: 'https://github.com/Kingalok18/Tallyline' }],
  resume: [
    'Built a RAG platform for fraud investigation in which every finding cites evidence that can be checked.',
    'Built LlamaIndex retrieval over three ChromaDB indexes with cross-encoder reranking.',
    'Automated coverage, warning-sign and cross-document mismatch checks, with a citation verifier.',
    'Combined scikit-learn risk models, trained on real Kaggle data, with document evidence in a configuration-driven design.',
    'Built document Q&A that answers with citations or replies “Not found” instead of guessing.',
  ],
}
