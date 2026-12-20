import type { Project } from '../types'

export const dpvDoc: Project = {
  slug: 'dpv-doc',
  name: 'DPV-Doc',
  category: 'Document forgery detection, final-year project',
  tagline: 'It finds the forgery, and notices when someone tried to hide it.',
  period: 'Final year, 2026',
  role: 'Team of four. My part is the datasets, including the AI-edited and adversarial samples.',
  overview:
    'DPV-Doc detects edits in images of receipts, invoices and IDs. It is also built for an attacker who adds invisible noise to fool the detector. It detects, purifies and verifies, then reports whether a document is genuine, tampered, or tampered and concealed.',
  problem:
    'Forgery detectors are usually tested on ordinary edits. Noise too faint to see can make one pass a forged receipt as genuine, or flag a genuine receipt as forged.',
  highlights: [
    'Covers ordinary edits, AI inpainting and hidden attacks',
    'An attack gate decides when an image needs cleaning',
    'Reports the attempt to hide a forgery as a finding of its own',
  ],
  features: [
    'Marks the edited pixels instead of giving only a yes or no',
    'Detects adversarial noise with a small residual network',
    'Purifies only the images the gate flags, so most clean documents are left alone',
    'Compares the result before and after purification to reach a verdict',
    'Writes an audit record for every document',
  ],
  stack: ['Python', 'PyTorch', 'ADCD-Net', 'EfficientNet', 'Stable Diffusion inpainting', 'PaddleOCR', 'Kaggle GPUs', 'Streamlit'],
  architecture:
    'A fine-tuned ADCD-Net produces a first mask of edited pixels. A gate then checks the image for adversarial noise. Clean images go straight to the verifier. Flagged images are purified and the detector runs a second time, so the verifier can compare the two masks.',
  diagram: {
    width: 960,
    description:
      'A document image goes to the detector and then to the attack gate. If no attack is found, it goes to the verifier. If an attack is found, the image is purified and detected again before the verifier gives the verdict.',
    nodes: [
      { id: 'd', x: 0, y: 30, label: 'Document image', sub: 'JPEG, OCR text mask', kind: 'external' },
      { id: 'det', x: 250, y: 30, label: 'Detect', sub: 'fine-tuned ADCD-Net', kind: 'core' },
      { id: 'g', x: 500, y: 30, label: 'Attack gate', sub: 'residual CNN' },
      { id: 'v', x: 750, y: 30, label: 'Verify', sub: 'compare, give verdict', kind: 'core' },
      { id: 'p', x: 500, y: 200, label: 'Purify', sub: 'ANSM-Doc U-Net' },
      { id: 'r', x: 750, y: 200, label: 'Detect again', sub: 'second mask' },
    ],
    edges: [
      { from: 'd', to: 'det' },
      { from: 'det', to: 'g' },
      { from: 'g', to: 'v', label: 'clean' },
      { from: 'g', to: 'p', sides: 'b-t', label: 'attacked' },
      { from: 'p', to: 'r' },
      { from: 'r', to: 'v', sides: 't-b' },
    ],
  },
  dataFlow: [
    {
      title: 'When a user uploads a document image',
      note: 'This is how the demo app works. It has no accounts and no database.',
      steps: [
        {
          title: 'The image is prepared',
          body: 'It is rotated the right way up, turned to greyscale and resized so the longest side is at most 512 pixels.',
        },
        {
          title: 'Text lines are found',
          body: 'OCR marks where the text is, because the detector relies on those regions. If no text is found, the user gets a warning.',
        },
        {
          title: 'The gate looks for an attack',
          body: 'When the user presses Analyse, a small network scores the image for hidden adversarial noise.',
        },
        {
          title: 'The detector marks edited pixels',
          body: 'The fine-tuned ADCD-Net gives every pixel a probability of being tampered with.',
        },
        {
          title: 'Flagged images are purified',
          body: 'If the gate found an attack, the noise is removed and the detector runs again.',
        },
        {
          title: 'The user gets a verdict',
          body: 'The app compares both results and explains the verdict. The user can download an audit record, which identifies the upload by its hash.',
          saved: 'JSON download',
        },
      ],
    },
  ],
  decisions: [
    {
      title: 'Purify only when the gate says so',
      body: 'Cleaning every image cost accuracy on normal documents. With the gate in front, F1 on clean documents was 0.686, against 0.587 when every image was purified.',
    },
    {
      title: 'Two kinds of attack data',
      body: 'The attack set hides real forgeries and also plants false alarms on genuine receipts. A defence tested on only one of them looks better than it is.',
    },
    {
      title: 'Genuine receipts in the training mix',
      body: 'The published model raised too many false alarms on real receipts. After fine-tuning with genuine ones included, the rate on our test set fell from 14% to 7%.',
    },
  ],
  challenges: [
    {
      title: 'A first gate that did not work',
      body: 'The original gate used hand-made signals and scored an AUC of 0.46, no better than guessing. A small network trained on residual noise replaced it and reached 0.996.',
    },
    {
      title: 'A purifier that learned nothing',
      body: 'The first version trained without errors but changed almost nothing, because its loss was near zero from the start. A new loss, and a check that the model can overfit a small batch, fixed it.',
    },
  ],
  results: {
    note: 'Team results on our own test sets at 512 px. The work is unpublished.',
    rows: [
      { label: 'Attack gate AUC', value: '0.996' },
      { label: 'Hidden forgeries not passed as genuine', value: '98.2%', detail: 'n = 1,984' },
      { label: 'Planted false alarms that succeed', value: '27%', detail: 'Without a defence: 65%' },
      { label: 'F1 on AI-edited documents', value: '0.43', detail: 'Before fine-tuning: 0.14' },
    ],
  },
  limits: [
    'Fine-tuning lowered F1 on heavily recompressed images, from 0.78 to 0.74 on the standard test set.',
    'Optimised attacks such as C&W are detected less reliably than simpler ones.',
    'A document takes 30 to 60 seconds on a CPU. There is no public demo yet.',
  ],
  shotNote: 'The receipt is from the CORD v2 dataset (CC BY 4.0), where shop details are already blurred.',
  shots: [
    { id: 'dpv-doc/clean', alt: 'Photo of a genuine receipt', caption: 'A genuine receipt.' },
    {
      id: 'dpv-doc/attacked',
      alt: 'The same receipt after adding invisible adversarial noise',
      caption: 'The same receipt after an attack that makes the detector report a forgery. It looks identical.',
    },
    { id: 'dpv-doc/noise', alt: 'The added noise, amplified so it can be seen', caption: 'The difference between the two, amplified 60 times.' },
  ],
  links: [],
  resume: [
    'Final-year project in a team of four: detects edited, AI-generated and adversarially hidden document forgeries.',
    'Worked on dataset preparation, AI-inpainted samples and adversarial samples (FGSM, PGD, MI-FGSM, C&W).',
    'The pipeline runs detection, an attack gate, purification and verification on a fine-tuned ADCD-Net.',
  ],
}
