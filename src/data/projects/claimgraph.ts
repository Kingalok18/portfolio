import type { Project } from '../types'

export const claimgraph: Project = {
  slug: 'claimgraph',
  name: 'ClaimGraph',
  category: 'Research claim and contradiction mapper',
  tagline: 'Two papers disagree. Is it a real conflict, or a different experiment?',
  period: 'Aug – Oct 2026',
  role: 'Personal project',
  overview:
    'ClaimGraph reads a folder of research papers and maps what they claim. It shows which findings agree, which conflict, and which only look like a conflict because the studies used different conditions. It runs entirely on one laptop with free models.',
  problem:
    'Comparing findings by hand across dozens of PDFs is slow. Asking a language model is fast, but it can invent a quote or call two unrelated experiments a contradiction.',
  highlights: [
    'Keeps a finding only when its quote is found in the source PDF',
    'Checks dataset, model, metric and setting before it calls a conflict',
    'Runs offline on an 8 GB laptop with a 3B model',
  ],
  features: [
    'Extracts claims as structured data: what was tested, what changed, and under which conditions',
    'Groups claims into topics by meaning',
    'Labels each pair as supports, contradicts, different setting or unclear',
    'Opens the PDF at the highlighted quote behind any claim',
    'Writes a topic report in which every sentence cites stored claims',
    'Has a labelling screen for measuring accuracy on your own papers',
  ],
  stack: ['Python', 'LangChain', 'LangGraph', 'llama.cpp', 'Qwen2.5-3B', 'DeBERTa-v3', 'bge-m3', 'HDBSCAN', 'Qdrant', 'MySQL', 'FastAPI', 'React'],
  architecture:
    'A PDF is split into sections and passages. A local model extracts claims as grammar-constrained JSON, and each quote is checked against the text. Verified claims go to MySQL and their embeddings to Qdrant. Claims are clustered into topics, and pairs are scored by an NLI model and a comparison of their conditions.',
  diagram: {
    width: 960,
    description:
      'PDFs are parsed, claims are extracted by a local model, and quotes are checked. Claims that fail are dropped. Verified claims are stored in MySQL and Qdrant, clustered into topics, compared with an NLI model and a condition check, and written into a cited report.',
    nodes: [
      { id: 'pdf', x: 0, y: 20, label: 'Parse PDFs', sub: 'PyMuPDF, sections', kind: 'external' },
      { id: 'llm', x: 250, y: 20, label: 'Extract claims', sub: 'Qwen2.5-3B, grammar' },
      { id: 'chk', x: 500, y: 20, label: 'Check the quote', sub: 'exact, then fuzzy', kind: 'core' },
      { id: 'drop', x: 750, y: 20, label: 'Dropped', sub: 'quote not in the paper', kind: 'external' },
      { id: 'db', x: 500, y: 140, label: 'MySQL and Qdrant', sub: 'claims, embeddings', kind: 'store' },
      { id: 'top', x: 250, y: 140, label: 'Group into topics', sub: 'bge-m3, HDBSCAN' },
      { id: 'nli', x: 250, y: 260, label: 'Compare pairs', sub: 'DeBERTa, both ways' },
      { id: 'con', x: 500, y: 260, label: 'Compare conditions', sub: 'dataset, model, metric', kind: 'core' },
      { id: 'rep', x: 750, y: 260, label: 'Graph and report', sub: 'cited sentences only' },
    ],
    edges: [
      { from: 'pdf', to: 'llm' },
      { from: 'llm', to: 'chk' },
      { from: 'chk', to: 'drop', dashed: true, label: 'fails' },
      { from: 'chk', to: 'db', sides: 'b-t', label: 'passes' },
      { from: 'db', to: 'top', sides: 'l-r' },
      { from: 'top', to: 'nli', sides: 'b-t' },
      { from: 'nli', to: 'con' },
      { from: 'con', to: 'rep' },
    ],
  },
  dataFlow: [
    {
      title: 'When a user uploads a paper',
      steps: [
        {
          title: 'The file is checked',
          body: 'Only PDFs are accepted. The app looks at the first bytes as well as the file name, and refuses anything over 200 MB.',
        },
        {
          title: 'The PDF is saved',
          body: 'It is copied into the uploads folder under a safe name. An existing file is never overwritten.',
          saved: 'Local folder',
        },
        {
          title: 'Duplicates are skipped',
          body: 'The app takes a SHA-256 hash of the file. If that hash is already in the library, the paper is not imported again.',
        },
        {
          title: 'The text is read',
          body: 'The PDF is split into sections, and the title, authors and page positions are stored with them. If a PDF cannot be read, it is listed as failed with the reason.',
          saved: 'MySQL',
        },
      ],
    },
    {
      title: 'When the user starts the analysis',
      steps: [
        {
          title: 'Claims are extracted',
          body: 'A background job sends the paper to the local model one passage at a time. The user can follow the progress or cancel.',
        },
        {
          title: 'Every quote is checked',
          body: 'A claim is kept only if its quote is found in the paper. The job saves after each passage, so a stopped run can continue.',
          saved: 'MySQL',
        },
        {
          title: 'Claims are indexed and grouped',
          body: 'Each verified claim becomes an embedding, and claims with similar meaning are grouped into topics.',
          saved: 'Qdrant and MySQL',
        },
        {
          title: 'Pairs are compared',
          body: 'Claims in the same topic are compared for agreement and for matching conditions. The results appear as a graph, and the user can ask for a cited report.',
          saved: 'MySQL',
        },
      ],
    },
  ],
  decisions: [
    {
      title: 'Verify the quote, not the model',
      body: 'Every claim carries a quote. It is kept only if that text is found in the PDF, exactly or by close match, and its numbers agree. This is what makes a small model usable.',
    },
    {
      title: 'A different setting is its own answer',
      body: 'Many apparent contradictions are two experiments on different datasets. Conditions are compared before a pair can be labelled a conflict.',
    },
    {
      title: 'Everything local',
      body: 'A quantised 3B model runs through llama.cpp on a laptop CPU. Papers never leave the machine, and the app works offline after setup.',
    },
  ],
  challenges: [
    {
      title: 'Runs that take hours on a CPU',
      body: 'Each finished passage is saved straight away. After a crash or restart, the next run continues from the last one.',
    },
    {
      title: 'Not enough memory for every model',
      body: 'The language, embedding and comparison models do not fit in 8 GB together, so they are used one after another.',
    },
  ],
  results: {
    note: 'From the project’s evaluation scripts, run on 6 and 7 November 2026.',
    rows: [
      { label: 'Stored claims with an unverified quote, 5 real papers', value: '0', detail: '22 claims kept, 11 dropped' },
      { label: 'Planted relations labelled correctly', value: '5 of 5', detail: 'Four short test papers' },
      { label: 'Comparison model on SciFact, one direction', value: '56%', detail: 'n = 450, before any fine-tuning' },
    ],
  },
  limits: [
    'The comparison model is weak on scientific wording, so real papers produce many “unclear” pairs.',
    'A verified quote proves the sentence exists, not that the claim summarises it well.',
    'Results that appear only in tables are usually missed.',
  ],
  shotNote: 'The dark screens use short test papers written for the project. The light graph comes from real papers on document forgery.',
  shots: [
    {
      id: 'claimgraph/pair',
      alt: 'ClaimGraph panel comparing two contradicting claims about dropout with their conditions',
      caption: 'Two claims with matching conditions and opposite results: a real contradiction.',
    },
    {
      id: 'claimgraph/graph',
      alt: 'ClaimGraph topic graph with supports, contradicts and different-setting lines',
      caption: 'One topic as a graph. The line style shows how two claims relate.',
    },
    {
      id: 'claimgraph/graph-real',
      alt: 'ClaimGraph topic graph built from real research papers with many unclear links',
      caption: 'A topic from real papers. Most links are “unclear”: the tool does not force an answer.',
    },
    { id: 'claimgraph/report', alt: 'ClaimGraph topic report with cited sentences', caption: 'A topic report. Each sentence cites the claims behind it.' },
    { id: 'claimgraph/library', alt: 'ClaimGraph library page listing papers', caption: 'Paper library.' },
  ],
  links: [{ label: 'Source code', href: 'https://github.com/Kingalok18/claimgraph' }],
  resume: [
    'Built a local research assistant that maps supporting and contradicting findings across papers.',
    'Extracted findings with LangChain and grammar-constrained JSON on Qwen2.5-3B (llama.cpp).',
    'Verified every quote against the source PDF with exact and fuzzy matching and number checks.',
    'Paired a DeBERTa-v3 NLI model with condition checks to separate real conflicts from setting differences.',
    'Clustered findings with bge-m3 and HDBSCAN, with embeddings in Qdrant and data in MySQL.',
  ],
}
