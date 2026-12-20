import type { Project } from '../types'

export const breathahead: Project = {
  slug: 'breathahead',
  name: 'BreathAhead',
  category: 'Stubble fire and smoke early warning',
  tagline: 'Satellites see the fire hours before the smoke reaches Delhi.',
  period: 'Oct – Nov 2026',
  role: 'Team project. My part is the Spring Boot backend.',
  overview:
    'BreathAhead estimates when smoke from crop fires in Punjab and Haryana will reach Delhi-NCR. It combines NASA satellite fire detections with wind forecasts, then gives each area a threat level and an arrival time.',
  problem:
    'Ground sensors report bad air after it arrives. The fires that cause it are visible from orbit much earlier, and the wind forecast says which way the smoke will go.',
  highlights: [
    'Reads NASA FIRMS VIIRS fire detections and Open-Meteo wind forecasts',
    'Finds upwind fire clusters with grid cells, Haversine distance and bearings',
    'Replays 1 November 2024, a peak burning day, from real data',
  ],
  features: [
    'Scores fire risk on a 0.1° grid, about 10 km per cell',
    'Estimates smoke arrival from distance, wind speed and wind direction',
    'Shows fires, risk cells and smoke paths on a map',
    'Gives a threat level and suggested actions for nine areas of Delhi-NCR',
    'Keeps the last good snapshot if an outside API fails',
  ],
  stack: ['Java 21', 'Spring Boot', 'NASA FIRMS API', 'Open-Meteo API', 'Python', 'Leaflet', 'JavaScript'],
  architecture:
    'The Spring Boot service fetches fires and wind on a schedule. One calculator turns recent and historical fires into a risk score for each grid cell. The other finds clusters upwind of each city and estimates arrival time. The results are served as JSON and shown on a Leaflet map. The team’s original pipeline is in Python, and the Java service covers the same steps.',
  diagram: {
    width: 960,
    description:
      'NASA FIRMS fire detections and Open-Meteo wind forecasts feed a scheduled ingestion service. A risk calculator and a smoke calculator process them, and a REST API serves the snapshot to a Leaflet dashboard.',
    nodes: [
      { id: 'n', x: 0, y: 30, label: 'NASA FIRMS', sub: 'VIIRS fire detections', kind: 'external' },
      { id: 'o', x: 0, y: 190, label: 'Open-Meteo', sub: 'hourly wind forecast', kind: 'external' },
      { id: 'i', x: 250, y: 110, label: 'Scheduled ingestion', sub: 'every 3 hours' },
      { id: 'r', x: 500, y: 30, label: 'Risk calculator', sub: 'history, recent fires', kind: 'core' },
      { id: 's', x: 500, y: 190, label: 'Smoke calculator', sub: 'upwind clusters, ETA', kind: 'core' },
      { id: 'a', x: 750, y: 110, label: 'REST API and map', sub: '/risk, /smoke, /health' },
    ],
    edges: [
      { from: 'n', to: 'i' },
      { from: 'o', to: 'i' },
      { from: 'i', to: 'r' },
      { from: 'i', to: 's' },
      { from: 'r', to: 'a' },
      { from: 's', to: 'a' },
    ],
  },
  dataFlow: [
    {
      title: 'When new satellite data arrives',
      note: 'Users do not upload or register anything here. The data comes from NASA and Open-Meteo.',
      steps: [
        {
          title: 'The service asks for new data',
          body: 'Every three hours it requests fire detections for the last two days from NASA FIRMS, and hourly wind for each Delhi-NCR area from Open-Meteo. A failed request is tried up to three times.',
        },
        {
          title: 'Fires are filtered',
          body: 'Low-confidence detections, broken rows and points outside Punjab and Haryana are left out.',
        },
        {
          title: 'Risk is scored',
          body: 'Recent fires and past burning seasons are combined into a score for each 0.1° grid cell.',
        },
        {
          title: 'Smoke arrival is estimated',
          body: 'For each area, the service finds the fires upwind and works out a threat level and an arrival time.',
        },
        {
          title: 'The snapshot is replaced',
          body: 'The new result replaces the old one only after every step has worked. If something fails, the last good snapshot stays.',
          saved: 'Memory and a JSON file',
        },
      ],
    },
    {
      title: 'When a user opens the map',
      steps: [
        {
          title: 'The page loads the snapshot',
          body: 'The browser calls /risk and /smoke. If the API does not answer, it loads the saved JSON file instead.',
        },
        {
          title: 'The user picks an area',
          body: 'The map shows the fires, the risk cells and the smoke path, with the threat level for that area.',
        },
      ],
    },
  ],
  decisions: [
    {
      title: 'A formula people can read',
      body: 'Risk and arrival time are simple, documented calculations, not a black box. A school deciding whether to cancel outdoor assembly can see why the level is high.',
    },
    {
      title: 'Grid cells before distance maths',
      body: 'Fires are grouped into 0.1° cells first. Distance and bearing are then worked out per cell, not per fire.',
    },
    {
      title: 'Weighted median for arrival',
      body: 'Each upwind cluster gives its own arrival time. The median, weighted by fire intensity, stops one distant fire from skewing the estimate.',
    },
  ],
  challenges: [
    {
      title: 'Almost no wind',
      body: 'Dividing by a wind speed near zero gives a meaningless arrival time. Below 3 km/h the service reports stagnant air, because smoke then builds up locally.',
    },
    {
      title: 'A problem with one season',
      body: 'Outside the burning season there is little to show. Replay mode loads a real peak day, so the system can be explored all year.',
    },
  ],
  results: {
    note: 'The team’s back-test on 22 peak-season days in 2024 and 2025, scored on the 50 highest-risk cells for each day.',
    rows: [
      { label: 'Precision, BreathAhead combined score', value: '37.7%' },
      { label: 'Precision, yesterday’s fires', value: '24.6%', detail: 'Baseline' },
      { label: 'Precision, history only', value: '41.3%', detail: 'Baseline, still ahead of the combined score' },
    ],
  },
  limits: [
    'The history-only baseline beats the combined score, so the weights need more work.',
    'Smoke paths are straight lines from surface wind. Real plumes bend, rise and mix.',
    'SMS alerts are planned and not built yet.',
  ],
  shotNote: 'Replay of 1 November 2024, from real satellite and wind data.',
  shots: [
    {
      id: 'breathahead/noida',
      alt: 'BreathAhead dashboard showing 179 active fires and a high smoke risk for Noida, arriving in about 24 hours',
      caption: 'The dashboard with Noida selected: 51 upwind fires, with smoke expected in about 24 hours.',
    },
    {
      id: 'breathahead/corridor',
      alt: 'Dark map of fires across Punjab and Haryana with risk cells and dashed smoke paths to Delhi-NCR',
      caption: 'Fires across Punjab and Haryana, the risk grid and the smoke paths towards Delhi-NCR.',
    },
    {
      id: 'breathahead/playbook',
      alt: 'Suggested actions for schools, homes, vulnerable people and the city when the Noida threat level is high',
      caption: 'Suggested actions for schools, homes and the city, based on the threat level.',
    },
    { id: 'breathahead/validation', alt: 'BreathAhead validation page comparing the model with two baselines', caption: 'Back-test results against two baselines.' },
  ],
  links: [
    { label: 'Team repository', href: 'https://github.com/Parshuram02/BreathAhead' },
    { label: 'Live dashboard', href: 'https://breathahead-web.vercel.app/' },
  ],
  resume: [
    'Integrated the NASA FIRMS VIIRS and Open-Meteo APIs to collect satellite fire data and wind forecasts.',
    'Built Spring Boot services that aggregate geospatial data into fire-risk assessments for Delhi-NCR.',
    'Used 0.1° grid indexing, Haversine distance and bearing calculations to find nearby fire clusters.',
    'Estimated fire risk and smoke arrival from wind direction, distance and historical fire data.',
  ],
}
