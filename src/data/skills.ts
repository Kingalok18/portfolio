// `in` lists project slugs (see projects.ts) and repository names (see github.ts) that use the skill.
// Leave it out for skills that no project on this site shows.
export interface Skill { name: string; in?: string[] }
export interface SkillGroup { name: string; note?: string; skills: Skill[] }

export const skillGroups: SkillGroup[] = [
  {
    name: 'Backend',
    skills: [
      { name: 'Spring Boot', in: ['mergemate', 'dailystride', 'breathahead', 'DevForge', 'Synapse-Backend', 'RAG-Storage'] },
      { name: 'REST APIs', in: ['mergemate', 'dailystride', 'breathahead', 'claimgraph', 'tallyline'] },
      { name: 'Microservices', in: ['dailystride', 'DevForge', 'RAG-Storage'] },
      { name: 'Spring Security', in: ['mergemate', 'Synapse-Backend', 'money_manager'] },
      { name: 'Spring Data JPA', in: ['mergemate', 'dailystride', 'money_manager'] },
      { name: 'FastAPI', in: ['claimgraph', 'tallyline'] },
    ],
  },
  {
    name: 'Distributed systems',
    note: 'Foundational',
    skills: [
      { name: 'RabbitMQ', in: ['dailystride'] },
      { name: 'Apache Kafka', in: ['DevForge'] },
      { name: 'API Gateway', in: ['dailystride', 'DevForge', 'RAG-Storage'] },
      { name: 'Eureka', in: ['dailystride', 'RAG-Storage'] },
      { name: 'Config Server', in: ['dailystride', 'RAG-Storage'] },
      { name: 'gRPC' },
    ],
  },
  {
    name: 'AI and retrieval',
    skills: [
      { name: 'RAG', in: ['mergemate', 'tallyline'] },
      { name: 'LLM integration', in: ['mergemate', 'dailystride', 'claimgraph', 'tallyline'] },
      { name: 'Spring AI', in: ['mergemate'] },
      { name: 'LangChain', in: ['claimgraph'] },
      { name: 'LangGraph', in: ['claimgraph'] },
      { name: 'LlamaIndex', in: ['tallyline'] },
      { name: 'Transformers', in: ['claimgraph', 'tallyline'] },
      { name: 'scikit-learn', in: ['tallyline'] },
    ],
  },
  {
    name: 'Data stores',
    skills: [
      { name: 'MySQL', in: ['mergemate', 'dailystride', 'claimgraph', 'Synapse-Backend', 'DevForge'] },
      { name: 'MongoDB', in: ['dailystride', 'DevForge', 'Synapse-Backend'] },
      { name: 'Redis', in: ['Synapse-Backend', 'RAG-Storage'] },
      { name: 'PostgreSQL', in: ['RAG-Storage'] },
      { name: 'Qdrant', in: ['claimgraph'] },
      { name: 'ChromaDB', in: ['tallyline'] },
    ],
  },
  {
    name: 'Languages',
    skills: [
      { name: 'Java', in: ['mergemate', 'dailystride', 'breathahead', 'DevForge', 'Synapse-Backend', 'RAG-Storage'] },
      { name: 'Python', in: ['claimgraph', 'tallyline', 'dpv-doc'] },
      { name: 'JavaScript', in: ['mergemate', 'dailystride'] },
      { name: 'SQL', in: ['mergemate', 'claimgraph'] },
      { name: 'C++' },
    ],
  },
  {
    name: 'Frontend and tools',
    skills: [
      { name: 'React', in: ['mergemate', 'dailystride', 'claimgraph', 'Synapse-Frontend'] },
      { name: 'Docker', in: ['mergemate', 'DevForge', 'Synapse-Backend', 'RAG-Storage'] },
      { name: 'GitHub Actions', in: ['mergemate'] },
      { name: 'Maven', in: ['mergemate', 'dailystride', 'breathahead'] },
      { name: 'Git and GitHub' },
      { name: 'Postman' },
      { name: 'IntelliJ IDEA' },
      { name: 'VS Code' },
    ],
  },
]
