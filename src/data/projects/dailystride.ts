import type { Project } from '../types'

export const dailystride: Project = {
  slug: 'dailystride',
  name: 'DailyStride',
  category: 'Microservices fitness platform',
  tagline: 'Log a workout now. The coaching arrives when it is ready.',
  period: 'Jan – Mar 2026',
  role: 'Personal project',
  overview:
    'DailyStride tracks runs, walks and rides and returns AI coaching for each one. The backend is six Spring Boot services behind a gateway. They find each other through Eureka and load their settings from a central config server.',
  problem:
    'An AI recommendation can take seconds. If logging a workout waited for it, every slow or failed AI call would become a slow or failed save.',
  highlights: [
    'Six Spring Boot services with service discovery and central configuration',
    'RabbitMQ separates saving a workout from analysing it',
    'MySQL for users, MongoDB for activities and recommendations',
  ],
  features: [
    'Logs running, walking and cycling sessions, with streaks and totals',
    'Returns coaching for each session: analysis, improvements, suggestions and safety notes',
    'Signs users in through Keycloak and creates their profile on the first request',
    'Includes a weight training planner with weekly splits and a rest timer',
  ],
  stack: ['Java', 'Spring Boot', 'Spring Cloud Gateway', 'Eureka', 'Config Server', 'RabbitMQ', 'MySQL', 'MongoDB', 'Keycloak', 'Google Gemini', 'React'],
  architecture:
    'Every request enters through the gateway, which validates the Keycloak token and forwards the user ID. The activity service confirms the user exists, saves the workout to MongoDB and publishes an event. The AI service consumes the event, calls Gemini and stores the recommendation.',
  diagram: {
    width: 960,
    description:
      'The React client calls the API gateway, which checks tokens with Keycloak and routes to the user, activity and AI services. The activity service publishes events to RabbitMQ, and the AI service consumes them and calls Gemini. Users are stored in MySQL, activities and recommendations in MongoDB. Every service uses Eureka and the config server.',
    nodes: [
      { id: 'ui', x: 0, y: 140, w: 180, label: 'React client', sub: 'Vite, Material UI', kind: 'external' },
      { id: 'gw', x: 250, y: 140, w: 180, label: 'API gateway', sub: 'token check, routing', kind: 'core' },
      { id: 'kc', x: 250, y: 310, w: 180, label: 'Keycloak', sub: 'identity', kind: 'external' },
      { id: 'us', x: 510, y: 10, w: 190, label: 'User service', sub: 'Spring Data JPA' },
      { id: 'as', x: 510, y: 140, w: 190, label: 'Activity service', sub: 'saves, then publishes' },
      { id: 'mq', x: 510, y: 237, w: 190, h: 40, label: 'RabbitMQ', kind: 'store' },
      { id: 'ai', x: 510, y: 310, w: 190, label: 'AI service', sub: 'consumes events' },
      { id: 'my', x: 780, y: 10, w: 180, label: 'MySQL', sub: 'users', kind: 'store' },
      { id: 'mo', x: 780, y: 140, w: 180, label: 'MongoDB', sub: 'activities, coaching', kind: 'store' },
      { id: 'ge', x: 780, y: 310, w: 180, label: 'Google Gemini', sub: 'analysis', kind: 'external' },
      { id: 'infra', x: 250, y: 415, w: 710, h: 54, label: 'Eureka and Config Server', sub: 'every service registers here and loads its settings' },
    ],
    edges: [
      { from: 'ui', to: 'gw' },
      { from: 'gw', to: 'kc', sides: 'b-t', dashed: true },
      { from: 'gw', to: 'us' },
      { from: 'gw', to: 'as' },
      { from: 'gw', to: 'ai' },
      { from: 'as', to: 'us', sides: 't-b', label: 'valid user?', dashed: true },
      { from: 'as', to: 'mq', sides: 'b-t' },
      { from: 'mq', to: 'ai', sides: 'b-t' },
      { from: 'us', to: 'my' },
      { from: 'as', to: 'mo' },
      { from: 'ai', to: 'ge' },
      { from: 'ai', to: 'mo', sides: 'r-b', via: [[735, 342], [735, 260], [870, 260]] },
    ],
  },
  dataFlow: [
    {
      title: 'When a new user signs in',
      steps: [
        {
          title: 'Sign-in happens on Keycloak',
          body: 'The user signs in there and returns to the app with a token.',
        },
        {
          title: 'The gateway reads the token',
          body: 'On the first request, it asks the user service whether this person already has a profile.',
        },
        {
          title: 'The profile is created',
          body: 'If there is none, the gateway registers the user with the name and email from the token. If the email is already known, that profile is used.',
          saved: 'MySQL',
        },
        {
          title: 'The request continues',
          body: 'The gateway adds the user ID to the request and passes it to the right service.',
        },
      ],
    },
    {
      title: 'When a user logs a workout',
      steps: [
        {
          title: 'The user is checked',
          body: 'The activity service asks the user service whether the ID is valid.',
        },
        {
          title: 'The workout is saved',
          body: 'The user gets the saved workout back without waiting for the AI.',
          saved: 'MongoDB',
        },
        {
          title: 'An event is published',
          body: 'The workout also goes to a queue. If the queue is down, the workout is still saved, but no coaching follows.',
          saved: 'RabbitMQ',
        },
        {
          title: 'The coaching is written',
          body: 'The AI service takes the workout from the queue and asks Gemini for analysis, improvements, suggestions and safety notes. If the reply cannot be read, a default recommendation is stored.',
          saved: 'MongoDB',
        },
      ],
    },
  ],
  decisions: [
    {
      title: 'A queue in front of the AI',
      body: 'The activity service saves, publishes to RabbitMQ and replies. The AI service works through the queue at its own speed, so a slow model never blocks a user.',
    },
    {
      title: 'Two databases, each for a reason',
      body: 'User records are relational and need unique emails, so they live in MySQL. Workouts carry different metrics for each sport, which suits MongoDB documents.',
    },
    {
      title: 'Profiles created at the gateway',
      body: 'Keycloak owns the login and the application owns the profile. A gateway filter reads the token and registers the user on the first request, so nobody has to sign up twice.',
    },
  ],
  challenges: [
    {
      title: 'Model output that does not parse',
      body: 'Gemini’s reply is parsed into separate sections. If that fails, the service stores a safe default recommendation, so the workout page still works.',
    },
    {
      title: 'Starting six services in the right order',
      body: 'Configuration has to be up before anything else, then discovery. The README documents the order and what each service needs.',
    },
  ],
  limits: ['It runs locally and has no hosted version.', 'Distance and pace are estimated from duration, not from GPS.'],
  shotNote: 'The real frontend, filled with sample workouts. The coaching text is the example response from the project’s API documentation.',
  shots: [
    {
      id: 'dailystride/activities',
      alt: 'DailyStride dashboard with streak, energy, active time and workout cards',
      caption: 'Activity dashboard with streaks, totals and recent sessions.',
    },
    {
      id: 'dailystride/coach',
      alt: 'DailyStride AI coaching page with analysis, improvements and suggestions',
      caption: 'AI coaching for one run, split into analysis, improvements, suggestions and safety.',
    },
    {
      id: 'dailystride/splits',
      alt: 'DailyStride weight training planner with weekly schedule and rest timer',
      caption: 'Weight training planner with a weekly split and rest timer.',
    },
    { id: 'dailystride/landing', alt: 'DailyStride landing page', caption: 'Landing page before sign-in.' },
  ],
  links: [
    { label: 'Backend code', href: 'https://github.com/Kingalok18/DailyStride' },
    { label: 'Frontend code', href: 'https://github.com/Kingalok18/DailyStride-Frontend' },
  ],
  resume: [
    'Designed and built a platform of six Spring Boot microservices behind a central API gateway.',
    'Set up Eureka for service discovery and Config Server for central configuration.',
    'Used RabbitMQ for asynchronous, event-driven communication between services.',
    'Stored users in MySQL, and activities and recommendations in MongoDB.',
    'Integrated the Google Gemini API to generate personalised fitness recommendations.',
  ],
}
